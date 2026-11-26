import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, CheckCircle2, Compass, Play, Trophy } from "lucide-react";
import { getMyEnrollments } from "../../features/enrollments/enrollmentsApi";
import { useAuth } from "../../context/AuthContext";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";
import Button from "../../components/common/Button";
import DashboardCard from "../../components/common/DashboardCard";
import ProgressBar from "../../components/common/ProgressBar";
import { PageTransition } from "../../components/common/Motion";
import { fullName, getTopicFallback, imgSrc, progressPercent } from "../../utils/helpers";

export default function StudentDashboard() {
  const { user } = useAuth();
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyEnrollments()
      .then((res) => setEnrollments(res.data.enrollments || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader label="Loading your learning overview..." />;

  const active = enrollments.filter((e) => e.status === "active");
  const completed = enrollments.filter((e) => e.status === "completed");
  const totalLessonsCompleted = enrollments.reduce(
    (sum, e) => sum + (e.completedLessons?.length || 0),
    0
  );
  const completionRate = progressPercent(completed.length, enrollments.length);
  const ringRadius = 38;
  const ringCirc = 2 * Math.PI * ringRadius;
  const ringOffset = ringCirc - (completionRate / 100) * ringCirc;

  return (
    <PageTransition>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-accent-text">
              Student Dashboard
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-text sm:text-3xl">
              Welcome back, {fullName(user)}
            </h1>
          </div>
          <Link to="/courses">
            <Button size="sm">
              <Compass size={15} /> Explore Courses
            </Button>
          </Link>
        </div>

        {/* Stat Cards + Overall Progress Ring */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <DashboardCard
            label="Enrolled Courses"
            value={enrollments.length}
            hint={`${totalLessonsCompleted} lessons completed`}
            icon={BookOpen}
          />
          <DashboardCard
            label="In Progress"
            value={active.length}
            hint="Active courses"
            icon={Play}
          />
          <DashboardCard
            label="Completed"
            value={completed.length}
            hint="Finished courses"
            icon={Trophy}
          />

          <div className="flex items-center justify-between rounded-2xl border border-border bg-card p-5">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-text-secondary">
                Completion Rate
              </p>
              <p className="mt-2 text-3xl font-bold text-accent-text">{completionRate}%</p>
              <p className="mt-1 text-xs text-muted">
                {completed.length} of {enrollments.length} finished
              </p>
            </div>
            <svg width="92" height="92" className="-rotate-90 shrink-0">
              <circle
                cx="46"
                cy="46"
                r={ringRadius}
                stroke="#17211C"
                strokeWidth="8"
                fill="none"
              />
              <circle
                cx="46"
                cy="46"
                r={ringRadius}
                stroke="#10B981"
                strokeWidth="8"
                strokeLinecap="round"
                fill="none"
                strokeDasharray={ringCirc}
                strokeDashoffset={ringOffset}
                className="transition-all duration-700"
              />
            </svg>
          </div>
        </div>

        {/* Continue Learning */}
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-text">Continue Learning</h2>
            {enrollments.length > 0 && (
              <Link
                to="/student/my-learning"
                className="inline-flex items-center gap-1 text-xs font-semibold text-accent-text hover:underline"
              >
                View all <ArrowRight size={13} />
              </Link>
            )}
          </div>

          {active.length === 0 ? (
            <EmptyState
              title="No courses in progress"
              description="Browse the course catalog and enroll for free to start tracking your progress."
              action={
                <Link to="/courses">
                  <Button>Browse Courses</Button>
                </Link>
              }
            />
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {active.slice(0, 6).map((e) => {
                const c = e.courseId;
                if (!c) return null;
                const completedLessons = e.completedLessons?.length || 0;
                const total = c.lessonsCount || Math.max(completedLessons * 2, 1);
                const pct = progressPercent(completedLessons, total);
                const fallback = getTopicFallback(c.title);

                return (
                  <Link
                    key={e._id}
                    to={`/student/learn/${c._id}`}
                    className="group glow-card glow-card-hover flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="relative aspect-video overflow-hidden bg-bg-secondary">
                      <img
                        src={imgSrc(c.image, fallback)}
                        alt={c.title}
                        onError={(err) => {
                          if (err.currentTarget.src !== fallback) {
                            err.currentTarget.src = fallback;
                          }
                        }}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                      <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#10B981] text-[#080B0A] shadow-lg">
                        <Play size={14} className="ml-0.5 fill-current" />
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <h3 className="line-clamp-2 text-base font-semibold text-text group-hover:text-accent-text">
                        {c.title}
                      </h3>
                      <p className="mt-1 text-xs text-muted">
                        {completedLessons} lesson{completedLessons === 1 ? "" : "s"} completed
                      </p>
                      <div className="mt-auto pt-4">
                        <ProgressBar value={pct} />
                        <p className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-accent-text">
                          Resume lesson <ArrowRight size={13} />
                        </p>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {/* Completed Courses Quick Badge */}
        {completed.length > 0 && (
          <div className="rounded-2xl border border-border bg-card p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-text">
              <CheckCircle2 size={17} className="text-[#10B981]" />
              Completed Courses ({completed.length})
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {completed.map((e) =>
                e.courseId ? (
                  <Link
                    key={e._id}
                    to={`/student/learn/${e.courseId._id}`}
                    className="rounded-xl border border-[#10B981]/30 bg-[#10B981]/10 px-3 py-1.5 text-xs font-medium text-accent-text transition hover:bg-[#10B981]/20"
                  >
                    {e.courseId.title}
                  </Link>
                ) : null
              )}
            </div>
          </div>
        )}
      </div>
    </PageTransition>
  );
}
