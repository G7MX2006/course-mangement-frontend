import { useEffect, useState } from "react";
import { Layers } from "lucide-react";
import { getCategories } from "../../features/categories/categoriesApi";
import CategoryCard from "../../components/categories/CategoryCard";
import { CategoryGridSkeleton } from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";
import ErrorMessage from "../../components/common/ErrorMessage";
import { PageTransition, StaggerContainer, StaggerItem } from "../../components/common/Motion";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getCategories()
      .then((res) => setCategories(res.data.categories || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <PageTransition>
      <div className="border-b border-border/80 bg-bg-secondary/70">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1 text-xs font-medium text-accent-text">
            <Layers size={12} /> Browse Topics
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-text sm:text-4xl">
            Course Categories
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-text-secondary sm:text-base">
            Select a learning domain to view all available courses in that track.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        {loading ? (
          <CategoryGridSkeleton count={6} />
        ) : error ? (
          <ErrorMessage message={error} />
        ) : !categories.length ? (
          <EmptyState
            title="No categories yet"
            description="Categories created by administrators will appear here."
          />
        ) : (
          <StaggerContainer className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c) => (
              <StaggerItem key={c._id}>
                <CategoryCard category={c} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}
      </div>
    </PageTransition>
  );
}
