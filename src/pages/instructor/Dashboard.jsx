import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, CheckCircle2, FileEdit, PlusCircle } from "lucide-react";
import { getMyCourses } from "../../features/courses/coursesApi";
import Loader from "../../components/common/Loader";
import Button from "../../components/common/Button";
import DashboardCard from "../../components/common/DashboardCard";
import EmptyState from "../../components/common/EmptyState";
import { PageTransition } from "../../components/common/Motion";
import { getTopicFallback, imgSrc } from "../../utils/helpers";

export default function InstructorDashboard() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyCourses()
      .then((res) => setCourses(res.data.courses || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader label="Loading instructor workspace..." />;

  const published = courses.filter((c) => c.status === "published").length;
  const draft = courses.filter((c) => c.status === "draft").length;

  return (
    <PageTransition>
      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-accent-text">
              Instructor Studio
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-text sm:text-3xl">
              Instructor Overview
            </h1>
          </div>
          <Link to="/instructor/courses/create">
            <Button>
              <PlusCircle size={16} /> Create Course
            </Button>
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <DashboardCard
            label="Total Courses"
            value={courses.length}
            icon={BookOpen}
          />
          <DashboardCard
            label="Published"
            value={published}
            icon={CheckCircle2}
          />
          <DashboardCard
            label="Drafts"
            value={draft}
            icon={FileEdit}
            accent="amber"
          />
        </div>

        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-text">Recent Courses</h2>
            {courses.length > 0 && (
              <Link
                to="/instructor/courses"
                className="inline-flex items-center gap-1 text-xs font-semibold text-accent-text hover:underline"
              >
                Manage all <ArrowRight size={13} />
              </Link>
            )}
          </div>

          {!courses.length ? (
            <EmptyState
              title="No courses created yet"
              description="Create your first course and start adding YouTube video lessons."
              action={
                <Link to="/instructor/courses/create">
                  <Button>Create First Course</Button>
                </Link>
              }
            />
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {courses.slice(0, 6).map((c) => {
                const fallback = getTopicFallback(c.title);
                return (
                  <Link
                    key={c._id}
                    to={`/instructor/courses/${c._id}/edit`}
                    className="group glow-card glow-card-hover overflow-hidden rounded-2xl border border-border bg-card transition duration-300 hover:-translate-y-1"
                  >
                    <div className="relative aspect-video overflow-hidden bg-bg-secondary">
                      <img
                        src={imgSrc(c.image, fallback)}
                        alt={c.title}
                        onError={(e) => {
                          if (e.currentTarget.src !== fallback) {
                            e.currentTarget.src = fallback;
                          }
                        }}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      <span
                        className={`absolute right-3 top-3 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize backdrop-blur-sm ${
                          c.status === "published"
                            ? "border-[#10B981]/40 bg-bg/80 text-accent-text"
                            : "border-amber-500/40 bg-bg/80 text-amber-300"
                        }`}
                      >
                        {c.status}
                      </span>
                    </div>
                    <div className="p-4">
                      <h3 className="line-clamp-1 text-base font-semibold text-text group-hover:text-accent-text">
                        {c.title}
                      </h3>
                      <p className="mt-1 text-xs text-muted">
                        {c.categoryId?.title || "Uncategorized"} · Click to edit
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}
