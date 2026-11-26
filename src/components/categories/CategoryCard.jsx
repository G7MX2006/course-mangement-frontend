import { Link } from "react-router-dom";
import { ArrowUpRight, Layers } from "lucide-react";
import { imgSrc, FALLBACK_CATEGORY, getTopicFallback } from "../../utils/helpers";

export default function CategoryCard({ category }) {
  if (!category) return null;
  const fallback = getTopicFallback(category.title, FALLBACK_CATEGORY);

  return (
    <Link
      to={`/courses?categoryId=${category._id}`}
      className="group glow-card glow-card-hover relative overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-bg-secondary">
        <img
          src={imgSrc(category.image, fallback)}
          alt={category.title}
          onError={(e) => {
            if (e.currentTarget.src !== fallback) {
              e.currentTarget.src = fallback;
            }
          }}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080B0A] via-[#080B0A]/65 to-transparent" />
        <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
          <div>
            <div className="mb-1.5 inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#10B981]/30 bg-[#10B981]/20 text-[#34D399]">
              <Layers size={14} />
            </div>
            <h3 className="text-lg font-bold text-white transition-colors group-hover:text-[#34D399]">
              {category.title}
            </h3>
            {typeof category.coursesCount === "number" && (
              <p className="mt-0.5 text-xs text-white/75">
                {category.coursesCount} {category.coursesCount === 1 ? "course" : "courses"}
              </p>
            )}
          </div>
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-card/90 text-text-secondary transition-all group-hover:border-[#10B981]/50 group-hover:bg-[#10B981] group-hover:text-[#080B0A]">
            <ArrowUpRight size={15} />
          </span>
        </div>
      </div>
    </Link>
  );
}
