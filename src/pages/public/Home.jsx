import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  FolderKanban,
  GraduationCap,
  LineChart,
  Lock,
  MessageSquareQuote,
  Play,
  Search,
  Sparkles,
  Users,
} from "lucide-react";
import { getCourses } from "../../features/courses/coursesApi";
import { getCategories } from "../../features/categories/categoriesApi";
import { getCourseReviews } from "../../features/reviews/reviewsApi";
import { useAuth } from "../../context/AuthContext";
import CourseCard from "../../components/courses/CourseCard";
import CategoryCard from "../../components/categories/CategoryCard";
import Button from "../../components/common/Button";
import SectionHeading from "../../components/common/SectionHeading";
import RatingStars from "../../components/common/RatingStars";
import {
  CourseGridSkeleton,
  CategoryGridSkeleton,
} from "../../components/common/Loader";
import {
  AnimatedCounter,
  FadeIn,
  PageTransition,
  StaggerContainer,
  StaggerItem,
} from "../../components/common/Motion";
import { FALLBACK_COURSE, fullName, getTopicFallback, imgSrc, userInitials } from "../../utils/helpers";

const FEATURES = [
  {
    icon: Clock,
    title: "Learn at Your Own Pace",
    desc: "Access video lessons anytime from any device and resume exactly where you left off.",
  },
  {
    icon: Sparkles,
    title: "High-Quality Educational Content",
    desc: "Curated courses crafted by instructors with clear explanations and practical examples.",
  },
  {
    icon: Compass,
    title: "Organized Learning Paths",
    desc: "Sequential lesson progression keeps concepts structured from fundamentals to mastery.",
  },
  {
    icon: LineChart,
    title: "Track Your Progress",
    desc: "Automatic lesson completion tracking and visual progress bars show how far you have come.",
  },
  {
    icon: GraduationCap,
    title: "Learn from Experienced Instructors",
    desc: "Gain practical guidance from dedicated educators sharing real-world workflows.",
  },
];

export default function Home() {
  const { isAuthenticated, isAdmin, isInstructor } = useAuth();
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [totalCoursesCount, setTotalCoursesCount] = useState(null);
  const [categories, setCategories] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    Promise.all([getCourses({ limit: 8 }), getCategories()])
      .then(async ([cRes, catRes]) => {
        if (!active) return;
        const fetchedCourses = cRes.data.courses || [];
        setCourses(fetchedCourses);
        setTotalCoursesCount(
          typeof cRes.data.total === "number" ? cRes.data.total : fetchedCourses.length
        );
        setCategories(catRes.data.categories || []);

        if (fetchedCourses.length > 0) {
          const reviewResults = await Promise.all(
            fetchedCourses.slice(0, 3).map((course) =>
              getCourseReviews(course._id, { limit: 2 })
                .then((res) =>
                  (res.data.reviews || []).map((r) => ({
                    ...r,
                    courseTitle: course.title,
                    courseId: course._id,
                  }))
                )
                .catch(() => [])
            )
          );
          if (active) {
            setReviews(reviewResults.flat().slice(0, 6));
          }
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const onSearch = (e) => {
    e.preventDefault();
    const q = search.trim();
    if (q) {
      navigate(`/courses?search=${encodeURIComponent(q)}`);
    } else {
      navigate("/courses");
    }
  };

  const stats = useMemo(() => {
    const items = [];
    if (typeof totalCoursesCount === "number") {
      items.push({ label: "Published Courses", value: totalCoursesCount, icon: BookOpen });
    }
    if (categories.length > 0 || !loading) {
      items.push({ label: "Learning Categories", value: categories.length, icon: FolderKanban });
    }
    const instructorIds = new Set(
      courses.map((c) => c.instructorId?._id).filter(Boolean)
    );
    if (instructorIds.size > 0) {
      items.push({ label: "Active Instructors", value: instructorIds.size, icon: GraduationCap });
    }
    const hasStudentCounts = courses.some((c) => typeof c.studentsCount === "number");
    if (hasStudentCounts) {
      const studentsTotal = courses.reduce((sum, c) => sum + (c.studentsCount || 0), 0);
      items.push({ label: "Course Enrollments", value: studentsTotal, icon: Users });
    }
    return items;
  }, [totalCoursesCount, categories.length, courses, loading]);

  const startPath = isAuthenticated
    ? isAdmin
      ? "/admin/dashboard"
      : isInstructor
        ? "/instructor/dashboard"
        : "/student/dashboard"
    : "/register";

  const heroCourse = courses[0];
  const secondaryHeroCourse = courses[1];

  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border/80 bg-bg">
        <div className="bg-hero-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[880px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.20)_0%,rgba(5,150,105,0.06)_45%,transparent_72%)] blur-2xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-16 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:py-24">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/90 px-4 py-1.5 text-xs font-medium text-accent-text"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#10B981]" />
              Modern E-Learning Platform · 100% Free Access
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-text sm:text-5xl lg:text-6xl"
            >
              Learn Without Limits.{" "}
              <span className="bg-gradient-to-r from-[#34D399] via-[#10B981] to-[#059669] bg-clip-text text-transparent">
                Build Your Future.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg"
            >
              Master programming, design, data, and modern technology skills through structured video lessons, guided learning paths, and real-time progress tracking.
            </motion.p>

            <motion.form
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22 }}
              onSubmit={onSearch}
              className="mt-8 flex max-w-lg items-center gap-2 rounded-2xl border border-border bg-card p-1.5 shadow-xl shadow-black/15 focus-within:border-[#10B981]/60"
            >
              <Search size={18} className="ml-3 shrink-0 text-muted" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="What skill do you want to master today?"
                className="w-full bg-transparent px-2 py-2 text-sm text-text placeholder-muted outline-none"
              />
              <Button type="submit" size="sm" className="shrink-0 rounded-xl px-4 py-2.5">
                Search
              </Button>
            </motion.form>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <Link to="/courses">
                <Button size="lg" className="rounded-full px-7">
                  Explore Courses <ArrowRight size={17} />
                </Button>
              </Link>
              <Link to={startPath}>
                <Button size="lg" variant="outline" className="rounded-full px-7">
                  {isAuthenticated ? "Go to Dashboard" : "Start Learning"}
                </Button>
              </Link>
            </motion.div>
          </div>

          {/* Visual Hero Composition */}
          <div className="relative lg:col-span-5">
            <div className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.22)_0%,transparent_65%)] blur-2xl" />
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative overflow-hidden rounded-2xl border border-border bg-card p-3 shadow-2xl"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-bg-secondary">
                  <img
                    src={
                      heroCourse
                        ? imgSrc(heroCourse.image, getTopicFallback(heroCourse.title))
                        : FALLBACK_COURSE
                    }
                    alt={heroCourse?.title || "Modern developer learning workspace"}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080B0A] via-[#080B0A]/25 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#10B981]/20 px-2.5 py-0.5 text-[11px] font-medium text-[#34D399] backdrop-blur-sm">
                        <Play size={10} className="fill-current" />
                        {heroCourse?.categoryId?.title || "Featured Track"}
                      </span>
                      <p className="mt-1 truncate text-sm font-semibold text-white">
                        {heroCourse?.title || "Structured Video Learning"}
                      </p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#10B981] text-[#080B0A] shadow-lg shadow-[#10B981]/30">
                      <Play size={16} className="ml-0.5 fill-current" />
                    </span>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  <div className="rounded-xl border border-border bg-bg-secondary p-2.5">
                    <p className="text-[11px] text-muted">Format</p>
                    <p className="mt-0.5 text-xs font-semibold text-text">HD Video</p>
                  </div>
                  <div className="rounded-xl border border-border bg-bg-secondary p-2.5">
                    <p className="text-[11px] text-muted">Tracking</p>
                    <p className="mt-0.5 text-xs font-semibold text-accent-text">Auto-Save</p>
                  </div>
                  <div className="rounded-xl border border-border bg-bg-secondary p-2.5">
                    <p className="text-[11px] text-muted">Access</p>
                    <p className="mt-0.5 text-xs font-semibold text-text">100% Free</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [4, -4, 4] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="mt-4 hidden items-center gap-3 rounded-2xl border border-border bg-card/95 p-3.5 shadow-xl sm:flex lg:-ml-8 lg:max-w-xs"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#10B981]/30 bg-[#10B981]/15 text-accent-text">
                  <Award size={18} />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-text">
                    {secondaryHeroCourse?.title || "Guided Skill Progression"}
                  </p>
                  <p className="text-[11px] text-text-secondary">
                    {secondaryHeroCourse
                      ? `By ${fullName(secondaryHeroCourse.instructorId)}`
                      : "Step-by-step unlocked curriculum"}
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses Section */}
      <section id="featured-courses" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionHeading
          eyebrow="Featured Courses"
          title="Popular Courses to Start Today"
          subtitle="Explore published courses taught by instructors with structured lessons and real progress tracking."
          actionLabel="Explore all courses"
          actionTo="/courses"
        />

        {loading ? (
          <CourseGridSkeleton count={4} />
        ) : courses.length > 0 ? (
          <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {courses.map((course) => (
              <StaggerItem key={course._id}>
                <CourseCard course={course} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        ) : (
          <div className="rounded-2xl border border-border bg-card p-10 text-center">
            <p className="text-sm text-text-secondary">
              Published courses will appear here as soon as instructors publish them.
            </p>
          </div>
        )}
      </section>

      {/* Categories Section */}
      <section id="home-categories" className="border-y border-border/80 bg-bg-secondary/70 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Browse Topics"
            title="Explore Course Categories"
            subtitle="Choose a domain that matches your career goals and start building practical expertise."
            actionLabel="All categories"
            actionTo="/categories"
          />

          {loading ? (
            <CategoryGridSkeleton count={6} />
          ) : categories.length > 0 ? (
            <StaggerContainer className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {categories.slice(0, 6).map((cat) => (
                <StaggerItem key={cat._id}>
                  <CategoryCard category={cat} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          ) : (
            <div className="rounded-2xl border border-border bg-card p-10 text-center">
              <p className="text-sm text-text-secondary">
                Categories will appear once configured by an administrator.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Our Platform */}
      <section id="about" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionHeading
          eyebrow="Why LearnHub"
          title="Designed for Focused, Measurable Growth"
          subtitle="Every detail of the learning experience is built to keep you engaged without clutter or distractions."
          align="center"
        />

        <StaggerContainer className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feat) => (
            <StaggerItem key={feat.title}>
              <div className="group h-full rounded-2xl border border-border bg-card p-6 transition duration-300 hover:border-[#10B981]/45 hover:bg-surface/70">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#10B981]/30 bg-[#10B981]/10 text-accent-text transition group-hover:bg-[#10B981] group-hover:text-[#080B0A]">
                  <feat.icon size={20} />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-text">
                  {feat.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {feat.desc}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* Learning Experience Mockup Showcase */}
      <section className="border-y border-border/80 bg-bg-secondary/70 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Learning Experience"
            title="A Distraction-Free Workspace Built for Long Sessions"
            subtitle="Watch crisp video lessons, navigate structured chapters, and track every milestone in a dark emerald studio."
            align="center"
          />

          <FadeIn>
            <div className="relative overflow-hidden rounded-3xl border border-border bg-bg p-4 shadow-2xl sm:p-6">
              <div className="pointer-events-none absolute left-1/2 top-0 h-56 w-[620px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.18)_0%,transparent_70%)] blur-2xl" />

              {/* Top Mockup Header */}
              <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#10B981]/15 text-accent-text">
                    <GraduationCap size={17} />
                  </span>
                  <span className="text-sm font-bold text-text">
                    LearnHub Player
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-text-secondary">Course Progress</span>
                  <span className="rounded-full border border-[#10B981]/35 bg-[#10B981]/15 px-3 py-1 text-xs font-semibold text-accent-text">
                    68% Completed
                  </span>
                </div>
              </div>

              <div className="relative mt-5 grid gap-6 lg:grid-cols-12">
                {/* Video preview */}
                <div className="lg:col-span-8">
                  <div className="relative aspect-video overflow-hidden rounded-2xl border border-border bg-card">
                    <img
                      src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80"
                      alt="Course video player workspace"
                      className="h-full w-full object-cover opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080B0A] via-[#080B0A]/30 to-transparent" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#34D399]/50 bg-[#10B981]/90 text-[#080B0A] shadow-[0_0_30px_rgba(16,185,129,0.45)]">
                        <Play size={24} className="ml-1 fill-current" />
                      </div>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <p className="text-xs font-medium text-[#34D399]">
                        Lesson 03 · Active Lesson
                      </p>
                      <p className="mt-0.5 text-base font-bold text-white">
                        {heroCourse?.title || "Building Real-World Applications Step by Step"}
                      </p>
                      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#26352D]">
                        <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-[#059669] to-[#34D399]" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Lesson list preview */}
                <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-4 lg:col-span-4">
                  <div>
                    <div className="flex items-center justify-between border-b border-border pb-3">
                      <h4 className="text-sm font-semibold text-text">
                        Course Curriculum
                      </h4>
                      <span className="text-xs text-muted">4 Lessons</span>
                    </div>
                    <div className="mt-3 space-y-2.5">
                      {[
                        { title: "01. Course Introduction & Setup", status: "done" },
                        { title: "02. Core Architecture & Concepts", status: "done" },
                        { title: "03. Hands-On Implementation", status: "current" },
                        { title: "04. Final Review & Next Steps", status: "locked" },
                      ].map((item) => (
                        <div
                          key={item.title}
                          className={`flex items-center justify-between gap-3 rounded-xl border px-3 py-2.5 text-xs ${
                            item.status === "current"
                              ? "border-[#10B981]/45 bg-[#10B981]/12 text-text"
                              : item.status === "done"
                                ? "border-border bg-bg-secondary text-text-secondary"
                                : "border-border/60 bg-bg-secondary/50 text-muted"
                          }`}
                        >
                          <span className="truncate font-medium">{item.title}</span>
                          {item.status === "done" && (
                            <CheckCircle2 size={15} className="shrink-0 text-[#10B981]" />
                          )}
                          {item.status === "current" && (
                            <Play size={13} className="shrink-0 text-accent-text" />
                          )}
                          {item.status === "locked" && (
                            <Lock size={13} className="shrink-0 text-muted" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <Link to="/courses" className="mt-4 block">
                    <Button variant="secondary" className="w-full" size="sm">
                      Try the Learning Experience <ArrowRight size={14} />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Statistics Section (Real API data only) */}
      {stats.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <StaggerContainer className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <StaggerItem key={stat.label}>
                <div className="rounded-2xl border border-border bg-card p-6 text-center transition hover:border-[#10B981]/40">
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-[#10B981]/25 bg-[#10B981]/10 text-accent-text">
                    <stat.icon size={20} />
                  </div>
                  <p className="mt-4 text-3xl font-extrabold tracking-tight text-text sm:text-4xl">
                    <AnimatedCounter value={stat.value} />
                  </p>
                  <p className="mt-1.5 text-sm text-text-secondary">{stat.label}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </section>
      )}

      {/* Testimonials Section (Real review data or honest placeholder) */}
      <section className="border-t border-border/80 bg-bg-secondary/60 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Student Feedback"
            title="What Learners Say"
            subtitle="Verified reviews submitted by enrolled students across published courses."
            align="center"
          />

          {reviews.length > 0 ? (
            <StaggerContainer className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {reviews.map((rev) => (
                <StaggerItem key={rev._id}>
                  <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-6">
                    <div className="flex items-center justify-between gap-2">
                      <RatingStars rating={rev.rating} size={14} />
                      <MessageSquareQuote size={18} className="text-[#10B981]/50" />
                    </div>
                    <p className="mt-4 flex-1 text-sm leading-relaxed text-text-secondary">
                      "{rev.comment || "Great structured course and clear lessons."}"
                    </p>
                    <div className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#10B981] to-[#059669] text-xs font-bold text-[#080B0A]">
                        {userInitials(rev.studentId)}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-text">
                          {fullName(rev.studentId)}
                        </p>
                        {rev.courseTitle && (
                          <Link
                            to={`/courses/${rev.courseId}`}
                            className="block truncate text-xs text-accent-text hover:underline"
                          >
                            {rev.courseTitle}
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          ) : (
            <FadeIn>
              <div className="mx-auto max-w-xl rounded-2xl border border-dashed border-border bg-card p-10 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-surface text-accent-text">
                  <MessageSquareQuote size={20} />
                </div>
                <h3 className="mt-4 text-base font-semibold text-text">
                  Student reviews will appear here
                </h3>
                <p className="mt-1.5 text-sm text-text-secondary">
                  As learners enroll in courses and share their feedback, verified reviews will be highlighted in this section.
                </p>
                <Link to="/courses" className="mt-5 inline-block">
                  <Button size="sm" variant="outline">
                    Explore Courses
                  </Button>
                </Link>
              </div>
            </FadeIn>
          )}
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <FadeIn>
          <div className="relative overflow-hidden rounded-3xl border border-[#10B981]/30 bg-gradient-to-br from-card via-bg-secondary to-bg px-6 py-16 text-center shadow-2xl sm:px-12">
            <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.22)_0%,transparent_70%)] blur-2xl" />
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-3.5 py-1 text-xs font-medium text-accent-text">
                Start Learning Free
              </span>
              <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-text sm:text-4xl">
                Your Next Skill Starts Here.
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-text-secondary sm:text-base">
                Create your free LearnHub account, enroll in courses immediately, and track every completed lesson in one focused workspace.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <Link to={startPath}>
                  <Button size="lg" className="rounded-full px-8">
                    {isAuthenticated ? "Open Dashboard" : "Create Free Account"}{" "}
                    <ArrowRight size={17} />
                  </Button>
                </Link>
                <Link to="/courses">
                  <Button size="lg" variant="outline" className="rounded-full px-8">
                    Browse Catalog
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>
    </PageTransition>
  );
}
