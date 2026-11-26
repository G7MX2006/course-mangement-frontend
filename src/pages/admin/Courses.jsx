import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { getCourses } from "../../features/courses/coursesApi";
import CourseCard from "../../components/courses/CourseCard";
import { CourseGridSkeleton } from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";
import { PageTransition } from "../../components/common/Motion";

export default function AdminCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCourses({ limit: 24 })
      .then((res) => setCourses(res.data.courses || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <PageTransition>
      <div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-accent-text">
              Catalog Overview
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-text sm:text-3xl">
              Published Courses
            </h1>
            <p className="mt-1 text-sm text-text-secondary">
              Public course catalog visible to students.
            </p>
          </div>
          <Link
            to="/courses"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-text hover:underline"
          >
            Open public catalog <ArrowRight size={13} />
          </Link>
        </div>

        <div className="mt-8">
          {loading ? (
            <CourseGridSkeleton count={6} />
          ) : !courses.length ? (
            <EmptyState
              title="No published courses"
              description="Courses published by instructors will appear here."
            />
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {courses.map((c) => (
                <CourseCard key={c._id} course={c} />
              ))}
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}
