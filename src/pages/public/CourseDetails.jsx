import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "react-toastify";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  GraduationCap,
  Lock,
  Play,
  ShieldCheck,
  Star,
  Trash2,
  Users,
} from "lucide-react";
import { getCourse } from "../../features/courses/coursesApi";
import { cancelEnrollment, enroll, getEnrollment } from "../../features/enrollments/enrollmentsApi";
import { getCourseLessons } from "../../features/lessons/lessonsApi";
import {
  createReview,
  deleteReview,
  getCourseReviews,
  updateReview,
} from "../../features/reviews/reviewsApi";
import { useAuth } from "../../context/AuthContext";
import {
  formatDate,
  fullName,
  getTopicFallback,
  imgSrc,
  progressPercent,
  userInitials,
} from "../../utils/helpers";
import Button from "../../components/common/Button";
import Loader from "../../components/common/Loader";
import ErrorMessage from "../../components/common/ErrorMessage";
import RatingStars from "../../components/common/RatingStars";
import ProgressBar from "../../components/common/ProgressBar";
import { PageTransition } from "../../components/common/Motion";

export default function CourseDetails() {
  const { id } = useParams();
  const { user, isAuthenticated, isStudent } = useAuth();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [reviews, setReviews] = useState({ reviews: [], averageRating: 0, reviewsCount: 0 });
  const [enrolled, setEnrolled] = useState(false);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [error, setError] = useState("");
  const [curriculumOpen, setCurriculumOpen] = useState(true);

  const [ratingInput, setRatingInput] = useState(5);
  const [commentInput, setCommentInput] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);

  const loadReviews = useCallback(async () => {
    try {
      const rRes = await getCourseReviews(id, { limit: 10 });
      setReviews(rRes.data);
    } catch {
      /* ignore */
    }
  }, [id]);

  useEffect(() => {
    setLoading(true);
    setError("");
    Promise.all([
      getCourse(id),
      getCourseReviews(id, { limit: 10 }).catch(() => ({
        data: { reviews: [], averageRating: 0, reviewsCount: 0 },
      })),
      isAuthenticated && isStudent
        ? getEnrollment(id)
            .then(() => true)
            .catch(() => false)
        : Promise.resolve(false),
    ])
      .then(async ([cRes, rRes, isEnrolled]) => {
        const fetchedCourse = cRes.data.course;
        setCourse(fetchedCourse);
        setReviews(rRes.data);
        setEnrolled(isEnrolled);

        if (isEnrolled) {
          try {
            const lRes = await getCourseLessons(id);
            setLessons(lRes.data.lessons || []);
          } catch {
            setLessons(fetchedCourse?.lessons || []);
          }
        } else {
          setLessons(fetchedCourse?.lessons || []);
        }
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id, isAuthenticated, isStudent]);

  const myReview = (reviews.reviews || []).find(
    (r) => r.studentId?._id === user?._id
  );

  useEffect(() => {
    if (myReview) {
      setRatingInput(myReview.rating || 5);
      setCommentInput(myReview.comment || "");
    }
  }, [myReview]);

  const handleEnroll = async () => {
    if (!isAuthenticated) {
      navigate("/login", { state: { from: { pathname: `/courses/${id}` } } });
      return;
    }
    if (!isStudent) {
      toast.info("Only students can enroll in courses");
      return;
    }
    setEnrolling(true);
    try {
      await enroll(id);
      setEnrolled(true);
      toast.success("Enrolled successfully");
      const lRes = await getCourseLessons(id).catch(() => ({ data: { lessons: [] } }));
      setLessons(lRes.data.lessons || []);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setEnrolling(false);
    }
  };

  const handleUnenroll = async () => {
    if (!confirm("Unenroll from this course?")) return;
    setEnrolling(true);
    try {
      await cancelEnrollment(id);
      setEnrolled(false);
      setLessons(course?.lessons || []);
      toast.success("Enrollment cancelled");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setEnrolling(false);
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setSubmittingReview(true);
    try {
      if (myReview) {
        await updateReview(myReview._id, {
          rating: Number(ratingInput),
          comment: commentInput.trim(),
        });
        toast.success("Review updated");
      } else {
        await createReview({
          courseId: id,
          rating: Number(ratingInput),
          comment: commentInput.trim(),
        });
        toast.success("Review submitted");
      }
      await loadReviews();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmittingReview(false);
    }
  };

  const handleDeleteReview = async (reviewId) => {
    if (!confirm("Delete your review?")) return;
    try {
      await deleteReview(reviewId);
      setCommentInput("");
      setRatingInput(5);
      toast.success("Review deleted");
      await loadReviews();
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (loading) return <Loader label="Loading course details..." />;
  if (error) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <ErrorMessage message={error} />
      </div>
    );
  }
  if (!course) return null;

  const fallback = getTopicFallback(
    `${course.title || ""} ${course.categoryId?.title || ""}`
  );
  const completedCount = lessons.filter((l) => l.isCompleted).length;
  const totalLessons = lessons.length || course.lessonsCount || 0;
  const progress = enrolled && lessons.length > 0 ? progressPercent(completedCount, lessons.length) : 0;
  const avgRating = course.averageRating || reviews.averageRating || 0;
  const totalReviews = course.reviewsCount || reviews.reviewsCount || 0;

  return (
    <PageTransition>
      {/* Hero Banner */}
      <div className="relative overflow-hidden border-b border-border bg-bg-secondary">
        <div className="pointer-events-none absolute left-1/3 top-0 h-80 w-[600px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.14)_0%,transparent_70%)] blur-2xl" />

        <div className="relative mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <Link
              to="/courses"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary transition hover:text-accent-text"
            >
              <ArrowLeft size={14} /> Back to courses
            </Link>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-3 py-1 text-xs font-semibold text-accent-text">
                {course.categoryId?.title || "Course"}
              </span>
              {course.level && (
                <span className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium capitalize text-text-secondary">
                  {course.level}
                </span>
              )}
              <span className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-text-secondary">
                {course.price > 0 ? `$${course.price}` : "Free Access"}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-text sm:text-4xl">
              {course.title}
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-base">
              {course.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-text-secondary">
              <div className="flex items-center gap-2">
                <RatingStars rating={avgRating} showValue size={15} />
                <span className="text-xs text-muted">
                  ({totalReviews} {totalReviews === 1 ? "review" : "reviews"})
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs">
                <Users size={14} className="text-[#10B981]" />
                {course.studentsCount || 0} enrolled
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs">
                <BookOpen size={14} className="text-[#10B981]" />
                {totalLessons} {totalLessons === 1 ? "lesson" : "lessons"}
              </span>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#10B981]/30 bg-card text-xs font-bold text-accent-text">
                {userInitials(course.instructorId)}
              </span>
              <div>
                <p className="text-xs text-muted">Instructor</p>
                <p className="text-sm font-semibold text-text">
                  {fullName(course.instructorId)}
                </p>
              </div>
            </div>
          </div>

          {/* Enrollment Card */}
          <div className="lg:col-span-4">
            <div className="glow-card overflow-hidden rounded-2xl border border-border bg-card p-4">
              <div className="relative aspect-video overflow-hidden rounded-xl bg-bg-secondary">
                <img
                  src={imgSrc(course.image, fallback)}
                  alt={course.title}
                  onError={(e) => {
                    if (e.currentTarget.src !== fallback) {
                      e.currentTarget.src = fallback;
                    }
                  }}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-5 space-y-4">
                {enrolled && lessons.length > 0 && (
                  <div className="rounded-xl border border-border bg-bg-secondary p-3">
                    <ProgressBar value={progress} showLabel />
                    <p className="mt-1.5 text-xs text-muted">
                      {completedCount} of {lessons.length} lessons completed
                    </p>
                  </div>
                )}

                {enrolled ? (
                  <div className="space-y-2.5">
                    <Link to={`/student/learn/${course._id}`} className="block">
                      <Button className="w-full" size="lg">
                        <Play size={16} className="fill-current" /> Continue Learning
                      </Button>
                    </Link>
                    <button
                      type="button"
                      disabled={enrolling}
                      onClick={handleUnenroll}
                      className="w-full py-1.5 text-center text-xs text-muted transition hover:text-red-400"
                    >
                      Leave course
                    </button>
                  </div>
                ) : (
                  <Button
                    className="w-full"
                    size="lg"
                    loading={enrolling}
                    onClick={handleEnroll}
                  >
                    Enroll for Free
                  </Button>
                )}

                <div className="space-y-2 border-t border-border pt-4 text-xs text-text-secondary">
                  <div className="flex items-center gap-2">
                    <ShieldCheck size={15} className="text-[#10B981]" />
                    <span>100% free full lifetime access</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen size={15} className="text-[#10B981]" />
                    <span>{totalLessons} structured video lessons</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <GraduationCap size={15} className="text-[#10B981]" />
                    <span>Automatic progress tracking</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            {/* About */}
            <section className="rounded-2xl border border-border bg-card p-6">
              <h2 className="text-xl font-bold text-text">About This Course</h2>
              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-text-secondary">
                {course.description}
              </p>
            </section>

            {/* Expandable Curriculum */}
            <section className="overflow-hidden rounded-2xl border border-border bg-card">
              <button
                type="button"
                onClick={() => setCurriculumOpen((v) => !v)}
                className="flex w-full items-center justify-between bg-bg-secondary px-6 py-4 text-left"
              >
                <div>
                  <h2 className="text-lg font-bold text-text">Course Curriculum</h2>
                  <p className="mt-0.5 text-xs text-text-secondary">
                    {totalLessons} {totalLessons === 1 ? "lesson" : "lessons"} · Sequential guided path
                  </p>
                </div>
                <ChevronDown
                  size={18}
                  className={`text-text-secondary transition-transform duration-200 ${
                    curriculumOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {curriculumOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24 }}
                    className="overflow-hidden border-t border-border"
                  >
                    {lessons.length > 0 ? (
                      <ul className="divide-y divide-border/80">
                        {lessons.map((lesson, idx) => {
                          const canOpen = enrolled && !lesson.isLocked;
                          return (
                            <li
                              key={lesson._id}
                              className="flex items-center justify-between gap-4 px-6 py-3.5 transition hover:bg-surface/60"
                            >
                              <div className="flex min-w-0 items-center gap-3.5">
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-bg-secondary text-xs font-semibold">
                                  {lesson.isCompleted ? (
                                    <CheckCircle2 size={16} className="text-[#10B981]" />
                                  ) : lesson.isLocked ? (
                                    <Lock size={14} className="text-muted" />
                                  ) : (
                                    <span className="text-accent-text">{lesson.order || idx + 1}</span>
                                  )}
                                </span>
                                <div className="min-w-0">
                                  <p className="truncate text-sm font-medium text-text">
                                    {lesson.title}
                                  </p>
                                  {lesson.duration ? (
                                    <p className="mt-0.5 flex items-center gap-1 text-xs text-muted">
                                      <Clock size={11} /> {lesson.duration} min
                                    </p>
                                  ) : null}
                                </div>
                              </div>

                              {canOpen && (
                                <Link
                                  to={`/student/learn/${course._id}?lesson=${lesson._id}`}
                                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#10B981]/35 bg-[#10B981]/10 px-3 py-1.5 text-xs font-semibold text-accent-text transition hover:bg-[#10B981] hover:text-[#080B0A]"
                                >
                                  <Play size={12} /> Watch
                                </Link>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    ) : (
                      <div className="px-6 py-6 text-sm text-text-secondary">
                        {enrolled
                          ? "Lessons for this course will appear here once added by the instructor."
                          : `Enroll for free to unlock all ${totalLessons} sequential video lessons and track your completion progress.`}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </section>

            {/* Student Reviews */}
            <section className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-bold text-text">Student Reviews</h2>
                <div className="flex items-center gap-2 text-sm text-text-secondary">
                  <RatingStars rating={avgRating} showValue size={15} />
                  <span>({totalReviews})</span>
                </div>
              </div>

              {enrolled && isStudent && (
                <form
                  onSubmit={handleReviewSubmit}
                  className="rounded-2xl border border-border bg-card p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-text">
                      {myReview ? "Update your review" : "Write a review"}
                    </h3>
                    {myReview && (
                      <button
                        type="button"
                        onClick={() => handleDeleteReview(myReview._id)}
                        className="inline-flex items-center gap-1 text-xs text-red-400 hover:underline"
                      >
                        <Trash2 size={13} /> Delete review
                      </button>
                    )}
                  </div>

                  <div className="mt-3 flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRatingInput(star)}
                        className="p-0.5 transition hover:scale-110"
                        aria-label={`Rate ${star} stars`}
                      >
                        <Star
                          size={20}
                          className={
                            star <= ratingInput
                              ? "fill-[#34D399] text-accent-text"
                              : "text-[#26352D]"
                          }
                        />
                      </button>
                    ))}
                    <span className="ml-2 text-xs text-text-secondary">{ratingInput} / 5</span>
                  </div>

                  <textarea
                    rows={3}
                    value={commentInput}
                    onChange={(e) => setCommentInput(e.target.value)}
                    placeholder="Share your thoughts about this course..."
                    className="mt-3 w-full rounded-xl border border-border bg-bg-secondary px-3.5 py-2.5 text-sm text-text placeholder-muted outline-none focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/20"
                  />
                  <div className="mt-3 flex justify-end">
                    <Button type="submit" size="sm" loading={submittingReview}>
                      {myReview ? "Update Review" : "Submit Review"}
                    </Button>
                  </div>
                </form>
              )}

              {(reviews.reviews || []).length === 0 ? (
                <div className="rounded-2xl border border-dashed border-border bg-card p-8 text-center">
                  <p className="text-sm text-text-secondary">No student reviews yet.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {(reviews.reviews || []).map((r) => (
                    <div
                      key={r._id}
                      className="rounded-2xl border border-border bg-card p-5"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-surface text-xs font-bold text-accent-text">
                            {userInitials(r.studentId)}
                          </span>
                          <div>
                            <p className="text-sm font-semibold text-text">
                              {fullName(r.studentId)}
                            </p>
                            <p className="text-[11px] text-muted">
                              {formatDate(r.createdAt)}
                            </p>
                          </div>
                        </div>
                        <RatingStars rating={r.rating} size={13} />
                      </div>
                      {r.comment && (
                        <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                          {r.comment}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
