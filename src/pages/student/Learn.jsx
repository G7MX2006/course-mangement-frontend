import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "react-toastify";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  GraduationCap,
  ListVideo,
  Lock,
  Moon,
  Play,
  Sun,
} from "lucide-react";
import { completeLesson, getCourseLessons } from "../../features/lessons/lessonsApi";
import { getCourse } from "../../features/courses/coursesApi";
import { useTheme } from "../../context/ThemeContext";
import YouTubePlayer from "../../components/lessons/YouTubePlayer";
import ProgressBar from "../../components/common/ProgressBar";
import Loader from "../../components/common/Loader";
import ErrorMessage from "../../components/common/ErrorMessage";
import Button from "../../components/common/Button";
import { progressPercent } from "../../utils/helpers";

export default function Learn() {
  const { courseId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useTheme();

  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [completing, setCompleting] = useState(false);
  const [sectionOpen, setSectionOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const lessonId = searchParams.get("lesson");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [cRes, lRes] = await Promise.all([
        getCourse(courseId).catch(() => ({
          data: { course: { _id: courseId, title: "Course" } },
        })),
        getCourseLessons(courseId),
      ]);
      setCourse(cRes.data.course);
      const list = lRes.data.lessons || [];
      setLessons(list);
      if (!searchParams.get("lesson") && list.length) {
        const firstOpen = list.find((l) => !l.isLocked && !l.isCompleted) || list.find((l) => !l.isLocked) || list[0];
        setSearchParams({ lesson: firstOpen._id }, { replace: true });
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [courseId, setSearchParams, searchParams]);

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseId]);

  const current =
    lessons.find((l) => l._id === lessonId) || lessons.find((l) => !l.isLocked);
  const currentIndex = lessons.findIndex((l) => l._id === current?._id);
  const completedCount = lessons.filter((l) => l.isCompleted).length;
  const pct = progressPercent(completedCount, lessons.length);

  const selectLesson = (lesson) => {
    if (lesson.isLocked) {
      toast.info("Complete the previous lesson first");
      return;
    }
    setSearchParams({ lesson: lesson._id });
    setMobileSidebarOpen(false);
  };

  const goRelative = (dir) => {
    const next = lessons[currentIndex + dir];
    if (!next) return;
    selectLesson(next);
  };

  const markComplete = useCallback(async () => {
    if (!current || current.isCompleted || current.isLocked || completing) return;
    setCompleting(true);
    try {
      await completeLesson(current._id);
      toast.success("Lesson completed");
      const lRes = await getCourseLessons(courseId);
      setLessons(lRes.data.lessons || []);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setCompleting(false);
    }
  }, [current, completing, courseId]);

  if (loading) return <Loader label="Loading course workspace..." />;
  if (error) {
    return (
      <div className="min-h-screen bg-bg p-6">
        <div className="mx-auto max-w-2xl space-y-4 pt-12">
          <ErrorMessage message={error} />
          <Link to="/student/my-learning">
            <Button variant="outline">Back to My Learning</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-bg text-text">
      {/* Top Cinematic Player Bar */}
      <header className="sticky top-0 z-30 border-b border-border bg-bg-secondary/95 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1480px] items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => navigate(`/courses/${courseId}`)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-3 py-1.5 text-xs font-medium text-text-secondary transition hover:border-[#10B981]/50 hover:text-text"
            >
              <ArrowLeft size={14} />
              <span className="hidden sm:inline">Course</span>
            </button>
            <div className="hidden h-5 w-px bg-border sm:block" />
            <div className="flex items-center gap-2 min-w-0">
              <span className="hidden h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#10B981]/15 text-accent-text sm:flex">
                <GraduationCap size={15} />
              </span>
              <h1 className="truncate text-sm font-semibold text-text sm:text-base">
                {course?.title}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-3 sm:flex">
              <div className="w-36">
                <ProgressBar value={pct} />
              </div>
              <span className="rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-2.5 py-1 text-xs font-semibold text-accent-text">
                {pct}%
              </span>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="flex h-8 w-8 items-center justify-center rounded-xl border border-border bg-card text-text-secondary transition hover:border-[#10B981]/50 hover:text-primary"
            >
              {isDark ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            <button
              type="button"
              onClick={() => setMobileSidebarOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-3 py-1.5 text-xs font-medium text-text lg:hidden"
            >
              <ListVideo size={14} className="text-accent-text" />
              Lessons ({completedCount}/{lessons.length})
            </button>
          </div>
        </div>
        <div className="h-0.5 w-full bg-surface sm:hidden">
          <div
            className="h-full bg-gradient-to-r from-[#059669] to-[#34D399] transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
      </header>

      {/* Main Split Workspace */}
      <div className="mx-auto flex w-full max-w-[1480px] flex-1 flex-col lg:flex-row">
        {/* Video & Lesson Details */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {current && !current.isLocked ? (
            <div className="space-y-6">
              {current.videoId || current.embedUrl ? (
                <YouTubePlayer
                  videoId={current.videoId || current.embedUrl?.split("/").pop()}
                  onEnded={markComplete}
                  title={current.title}
                />
              ) : (
                <div className="flex aspect-video items-center justify-center rounded-2xl border border-border bg-card text-sm text-text-secondary">
                  Video unavailable for this lesson
                </div>
              )}

              {/* Lesson Info & Controls */}
              <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-border bg-bg-secondary px-2.5 py-0.5 text-xs font-medium text-text-secondary">
                        Lesson {currentIndex + 1} of {lessons.length}
                      </span>
                      {current.duration ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-border bg-bg-secondary px-2.5 py-0.5 text-xs text-text-secondary">
                          <Clock size={11} className="text-[#10B981]" /> {current.duration} min
                        </span>
                      ) : null}
                      {current.isCompleted && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#10B981]/30 bg-[#10B981]/15 px-2.5 py-0.5 text-xs font-semibold text-accent-text">
                          <CheckCircle2 size={12} /> Completed
                        </span>
                      )}
                    </div>
                    <h2 className="mt-3 text-xl font-bold text-text sm:text-2xl">
                      {current.title}
                    </h2>
                  </div>

                  {!current.isCompleted && (
                    <Button
                      size="sm"
                      variant="secondary"
                      loading={completing}
                      onClick={markComplete}
                    >
                      <CheckCircle2 size={15} className="text-[#10B981]" />
                      Mark Complete
                    </Button>
                  )}
                </div>

                {current.content && (
                  <div className="mt-5 border-t border-border pt-4">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">
                      Lesson Notes
                    </h3>
                    <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-text-secondary">
                      {current.content}
                    </p>
                  </div>
                )}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
                  <Button
                    variant="outline"
                    disabled={currentIndex <= 0}
                    onClick={() => goRelative(-1)}
                  >
                    <ChevronLeft size={16} /> Previous Lesson
                  </Button>
                  <Button
                    disabled={
                      currentIndex >= lessons.length - 1 ||
                      lessons[currentIndex + 1]?.isLocked
                    }
                    onClick={() => goRelative(1)}
                  >
                    Next Lesson <ChevronRight size={16} />
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex aspect-video flex-col items-center justify-center rounded-2xl border border-border bg-card p-6 text-center">
              <BookOpen size={28} className="text-[#10B981]" />
              <p className="mt-3 text-sm font-medium text-text-secondary">
                Select an unlocked lesson from the curriculum to begin.
              </p>
            </div>
          )}
        </main>

        {/* Curriculum Sidebar (Desktop always visible, mobile toggleable) */}
        <aside
          className={`${
            mobileSidebarOpen ? "block" : "hidden"
          } w-full shrink-0 border-t border-border bg-bg-secondary lg:block lg:w-96 lg:border-l lg:border-t-0`}
        >
          <div className="border-b border-border p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-accent-text">
                  Course Curriculum
                </p>
                <p className="mt-0.5 text-sm font-bold text-text">
                  {completedCount} of {lessons.length} lessons completed
                </p>
              </div>
              <span className="rounded-xl border border-border bg-card px-2.5 py-1 text-xs font-bold text-accent-text">
                {pct}%
              </span>
            </div>
            <div className="mt-3">
              <ProgressBar value={pct} />
            </div>
          </div>

          {/* Expandable Curriculum Section */}
          <div className="border-b border-border/60">
            <button
              type="button"
              onClick={() => setSectionOpen((v) => !v)}
              className="flex w-full items-center justify-between bg-card/60 px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-text-secondary hover:text-text"
            >
              <span>Course Lessons ({lessons.length})</span>
              <ChevronDown
                size={16}
                className={`transition-transform duration-200 ${
                  sectionOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {sectionOpen && (
                <motion.ul
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="max-h-[55vh] space-y-1.5 overflow-y-auto p-3 lg:max-h-[calc(100vh-215px)]"
                >
                  {lessons.map((lesson, idx) => {
                    const active = lesson._id === current?._id;
                    return (
                      <li key={lesson._id}>
                        <button
                          type="button"
                          onClick={() => selectLesson(lesson)}
                          className={`flex w-full items-start gap-3 rounded-xl border px-3.5 py-3 text-left transition-all ${
                            active
                              ? "border-[#10B981]/50 bg-[#10B981]/12 text-text shadow-[0_0_18px_-6px_rgba(16,185,129,0.3)]"
                              : lesson.isLocked
                                ? "border-transparent bg-card/40 text-muted cursor-not-allowed"
                                : "border-transparent bg-card/70 text-text-secondary hover:border-border hover:bg-surface hover:text-text"
                          }`}
                        >
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-border bg-bg text-xs font-semibold">
                            {lesson.isCompleted ? (
                              <CheckCircle2 size={14} className="text-[#10B981]" />
                            ) : lesson.isLocked ? (
                              <Lock size={12} className="text-muted" />
                            ) : active ? (
                              <Play size={11} className="fill-[#34D399] text-accent-text" />
                            ) : (
                              <span className="text-[11px] text-text-secondary">{idx + 1}</span>
                            )}
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium leading-snug">
                              {lesson.title}
                            </p>
                            <div className="mt-1 flex items-center gap-2 text-[11px] text-muted">
                              {lesson.duration ? <span>{lesson.duration} min</span> : null}
                              {active && (
                                <span className="font-semibold text-accent-text">
                                  Now Playing
                                </span>
                              )}
                              {lesson.isCompleted && !active && (
                                <span className="text-[#10B981]">Completed</span>
                              )}
                            </div>
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        </aside>
      </div>
    </div>
  );
}
