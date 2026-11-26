import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Play, RotateCcw } from "lucide-react";
import { getMyEnrollments } from "../../features/enrollments/enrollmentsApi";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";
import Button from "../../components/common/Button";
import ProgressBar from "../../components/common/ProgressBar";
import { PageTransition } from "../../components/common/Motion";
import { fullName, getTopicFallback, imgSrc, progressPercent } from "../../utils/helpers";

export default function MyLearning() {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyEnrollments()
      .then((res) => setEnrollments(res.data.enrollments || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader label="Loading enrolled courses..." />;

  return (
    <PageTransition>
      <div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-accent-text">
              My Learning
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-text sm:text-3xl">
              Enrolled Courses
            </h1>
            <p className="mt-1 text-sm text-text-secondary">
              Track your progress and jump right back into your lessons.
            </p>
          </div>
          <Link to="/courses">
            <Button variant="outline" size="sm">
              Browse More Courses
            </Button>
          </Link>
        </div>

        {!enrollments.length ? (
          <div className="mt-8">
            <EmptyState
              title="You haven't enrolled yet"
              description="Explore published courses and enroll for free to begin learning."
              action={
                <Link to="/courses">
                  <Button>Explore Courses</Button>
                </Link>
              }
            />
          </div>
        ) : (
          <div className="mt-8 space-y-4">
            {enrollments.map((e) => {
              const c = e.courseId;
              if (!c) return null;
              const completed = e.completedLessons?.length || 0;
              const isCompleted = e.status === "completed";
              const total = c.lessonsCount || Math.max(completed, 1) * (isCompleted ? 1 : 2);
              const pct = isCompleted ? 100 : progressPercent(completed, total);
              const fallback = getTopicFallback(c.title);

              return (
                <div
                  key={e._id}
                  className="glow-card glow-card-hover flex flex-col gap-5 rounded-2xl border border-border bg-card p-4 transition sm:flex-row sm:items-center sm:p-5"
                >
                  <img
                    src={imgSrc(c.image, fallback)}
                    alt={c.title}
                    onError={(err) => {
                      if (err.currentTarget.src !== fallback) {
                        err.currentTarget.src = fallback;
                      }
                    }}
                    className="aspect-video w-full rounded-xl object-cover sm:h-24 sm:w-44"
                  />

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                          isCompleted
                            ? "border-[#10B981]/35 bg-[#10B981]/15 text-accent-text"
                            : "border-border bg-bg-secondary text-text-secondary"
                        }`}
                      >
                        {isCompleted && <CheckCircle2 size={11} />}
                        {e.status}
                      </span>
                      {completed > 0 && (
                        <span className="text-xs text-muted">
                          {completed} lesson{completed === 1 ? "" : "s"} completed
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2 truncate text-base font-bold text-text">
                      {c.title}
                    </h3>
                    <p className="text-xs text-text-secondary">
                      Instructor: {fullName(c.instructorId)}
                    </p>

                    <div className="mt-3 max-w-md">
                      <ProgressBar value={pct} />
                    </div>
                  </div>

                  <Link to={`/student/learn/${c._id}`} className="shrink-0">
                    <Button size="sm" variant={isCompleted ? "secondary" : "primary"} className="w-full sm:w-auto">
                      {isCompleted ? (
                        <>
                          <RotateCcw size={14} /> Review
                        </>
                      ) : (
                        <>
                          <Play size={14} className="fill-current" /> Continue
                        </>
                      )}
                    </Button>
                  </Link>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </PageTransition>
  );
}
