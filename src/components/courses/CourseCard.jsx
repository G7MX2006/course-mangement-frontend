import { Link } from "react-router-dom";
import { ArrowUpRight, BookOpen, Users } from "lucide-react";
import { imgSrc, fullName, getTopicFallback } from "../../utils/helpers";
import RatingStars from "../common/RatingStars";

export default function CourseCard({ course }) {
  if (!course) return null;
  const instructor = course.instructorId;
  const category = course.categoryId;
  const rating = course.averageRating || 0;
  const reviewsCount = course.reviewsCount || 0;
  const fallback = getTopicFallback(
    `${course.title || ""} ${category?.title || ""}`
  );

  return (
    <Link
      to={`/courses/${course._id}`}
      className="group glow-card glow-card-hover flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1"
    >
      <div className="relative aspect-video overflow-hidden bg-bg-secondary">
        <img
          src={imgSrc(course.image, fallback)}
          alt={course.title}
          onError={(e) => {
            if (e.currentTarget.src !== fallback) {
              e.currentTarget.src = fallback;
            }
          }}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent opacity-80" />
        <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
          {category?.title && (
            <span className="rounded-full border border-border bg-bg/85 px-2.5 py-0.5 text-[11px] font-medium text-accent-text backdrop-blur-sm">
              {category.title}
            </span>
          )}
          {course.level && (
            <span className="rounded-full border border-border bg-bg/85 px-2.5 py-0.5 text-[11px] font-medium capitalize text-text-secondary backdrop-blur-sm">
              {course.level}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="line-clamp-2 text-base font-semibold leading-snug text-text transition-colors group-hover:text-accent-text">
          {course.title}
        </h3>

        <p className="mt-1.5 text-xs font-medium text-text-secondary">
          By {fullName(instructor)}
        </p>

        {course.description && (
          <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-muted">
            {course.description}
          </p>
        )}

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-text-secondary">
          {reviewsCount > 0 ? (
            <div className="flex items-center gap-1.5">
              <RatingStars rating={rating} showValue size={12} />
              <span className="text-muted">({reviewsCount})</span>
            </div>
          ) : (
            <span className="text-muted">New course</span>
          )}

          <div className="flex items-center gap-3 text-muted">
            {typeof course.studentsCount === "number" && (
              <span className="inline-flex items-center gap-1">
                <Users size={12} className="text-[#10B981]" />
                {course.studentsCount}
              </span>
            )}
            {typeof course.lessonsCount === "number" && (
              <span className="inline-flex items-center gap-1">
                <BookOpen size={12} className="text-[#10B981]" />
                {course.lessonsCount}
              </span>
            )}
          </div>
        </div>

        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between border-t border-border/80 pt-3.5">
            <span className="text-xs font-semibold text-accent-text">
              {course.price > 0 ? `$${course.price}` : "Free Access"}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-text transition-colors group-hover:text-accent-text">
              View Course
              <ArrowUpRight
                size={14}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
