import { Star } from "lucide-react";

export default function RatingStars({ rating = 0, showValue = false, size = 14 }) {
  const numeric = Number(rating) || 0;
  return (
    <div className="inline-flex items-center gap-1.5">
      <div className="inline-flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((i) => {
          const filled = numeric >= i - 0.25;
          return (
            <Star
              key={i}
              size={size}
              className={
                filled
                  ? "fill-[#34D399] text-accent-text"
                  : "fill-transparent text-[#26352D]"
              }
            />
          );
        })}
      </div>
      {showValue && (
        <span className="text-xs font-semibold text-text">
          {numeric.toFixed(1)}
        </span>
      )}
    </div>
  );
}
