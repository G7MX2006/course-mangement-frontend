import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { Edit3, Globe, ListVideo, PlusCircle, Trash2 } from "lucide-react";
import {
  deleteCourse,
  getMyCourses,
  updateCourseStatus,
} from "../../features/courses/coursesApi";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";
import Button from "../../components/common/Button";
import { PageTransition } from "../../components/common/Motion";
import { getTopicFallback, imgSrc } from "../../utils/helpers";

export default function MyCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () =>
    getMyCourses()
      .then((res) => setCourses(res.data.courses || []))
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));

  useEffect(() => {
    load();
  }, []);

  const onDelete = async (id) => {
    if (!confirm("Delete or archive this course?")) return;
    try {
      const { data } = await deleteCourse(id);
      toast.success(data.message || "Done");
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const onStatus = async (id, status) => {
    try {
      await updateCourseStatus(id, status);
      toast.success(`Course ${status}`);
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (loading) return <Loader label="Loading your courses..." />;

  return (
    <PageTransition>
      <div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-accent-text">
              Course Management
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-text sm:text-3xl">
              My Courses
            </h1>
          </div>
          <Link to="/instructor/courses/create">
            <Button>
              <PlusCircle size={16} /> Create Course
            </Button>
          </Link>
        </div>

        {!courses.length ? (
          <div className="mt-8">
            <EmptyState
              title="No courses yet"
              description="Create your first course and publish it once lessons are added."
              action={
                <Link to="/instructor/courses/create">
                  <Button>Create First Course</Button>
                </Link>
              }
            />
          </div>
        ) : (
          <div className="mt-8 space-y-4">
            {courses.map((c) => {
              const fallback = getTopicFallback(c.title);
              return (
                <div
                  key={c._id}
                  className="glow-card flex flex-col gap-4 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:p-5"
                >
                  <img
                    src={imgSrc(c.image, fallback)}
                    alt={c.title}
                    onError={(e) => {
                      if (e.currentTarget.src !== fallback) {
                        e.currentTarget.src = fallback;
                      }
                    }}
                    className="aspect-video w-full rounded-xl object-cover sm:h-24 sm:w-40"
                  />

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                          c.status === "published"
                            ? "border-[#10B981]/35 bg-[#10B981]/15 text-accent-text"
                            : "border-amber-500/35 bg-amber-500/15 text-amber-300"
                        }`}
                      >
                        {c.status}
                      </span>
                      {c.categoryId?.title && (
                        <span className="text-xs text-muted">
                          {c.categoryId.title}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 truncate text-base font-bold text-text">
                      {c.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Link to={`/instructor/courses/${c._id}/lessons`}>
                      <Button size="sm" variant="secondary">
                        <ListVideo size={14} /> Lessons
                      </Button>
                    </Link>
                    <Link to={`/instructor/courses/${c._id}/edit`}>
                      <Button size="sm" variant="outline">
                        <Edit3 size={14} /> Edit
                      </Button>
                    </Link>
                    {c.status === "draft" && (
                      <Button size="sm" onClick={() => onStatus(c._id, "published")}>
                        <Globe size={14} /> Publish
                      </Button>
                    )}
                    {c.status === "published" && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => onStatus(c._id, "draft")}
                      >
                        Unpublish
                      </Button>
                    )}
                    <Button size="sm" variant="danger" onClick={() => onDelete(c._id)}>
                      <Trash2 size={14} /> Delete
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </PageTransition>
  );
}
