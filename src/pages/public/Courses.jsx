import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ChevronLeft, ChevronRight, Filter, Search, X } from "lucide-react";
import { getCourses } from "../../features/courses/coursesApi";
import { getCategories } from "../../features/categories/categoriesApi";
import CourseCard from "../../components/courses/CourseCard";
import { CourseGridSkeleton } from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";
import ErrorMessage from "../../components/common/ErrorMessage";
import Input from "../../components/common/Input";
import Select from "../../components/common/Select";
import Button from "../../components/common/Button";
import { PageTransition, StaggerContainer, StaggerItem } from "../../components/common/Motion";

export default function Courses() {
  const [params, setParams] = useSearchParams();
  const [data, setData] = useState({ courses: [], total: 0, page: 1, totalPages: 1 });
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState(params.get("search") || "");
  const categoryId = params.get("categoryId") || "";
  const page = Number(params.get("page") || 1);

  useEffect(() => {
    setSearch(params.get("search") || "");
  }, [params]);

  useEffect(() => {
    getCategories()
      .then((res) => setCategories(res.data.categories || []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    setError("");
    getCourses({
      search: params.get("search") || undefined,
      categoryId: categoryId || undefined,
      page,
      limit: 12,
    })
      .then((res) => setData(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [params, categoryId, page]);

  const applyFilters = (e) => {
    e?.preventDefault();
    const next = new URLSearchParams();
    if (search.trim()) next.set("search", search.trim());
    if (categoryId) next.set("categoryId", categoryId);
    next.set("page", "1");
    setParams(next);
  };

  const setCategory = (id) => {
    const next = new URLSearchParams(params);
    if (id) next.set("categoryId", id);
    else next.delete("categoryId");
    next.set("page", "1");
    setParams(next);
  };

  const clearFilters = () => {
    setSearch("");
    setParams(new URLSearchParams());
  };

  const setPage = (p) => {
    const next = new URLSearchParams(params);
    next.set("page", String(p));
    setParams(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const hasFilters = Boolean(params.get("search") || categoryId);

  return (
    <PageTransition>
      <div className="border-b border-border/80 bg-bg-secondary/70">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1 text-xs font-medium text-accent-text">
            <Filter size={12} /> Course Catalog
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-text sm:text-4xl">
            Explore Published Courses
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-text-secondary sm:text-base">
            Filter by topic or search by keyword to find structured free courses tailored to your goals.
          </p>

          <form
            onSubmit={applyFilters}
            className="mt-7 flex flex-col gap-3 rounded-2xl border border-border bg-card p-3 sm:flex-row sm:items-center"
          >
            <Input
              icon={Search}
              placeholder="Search courses..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1"
            />
            <Select
              value={categoryId}
              onChange={(e) => setCategory(e.target.value)}
              className="sm:w-64"
            >
              <option value="">All categories</option>
              {categories.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.title}
                </option>
              ))}
            </Select>
            <div className="flex gap-2">
              <Button type="submit" className="w-full sm:w-auto">
                Search
              </Button>
              {hasFilters && (
                <Button type="button" variant="outline" onClick={clearFilters}>
                  <X size={16} /> Clear
                </Button>
              )}
            </div>
          </form>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        {loading ? (
          <CourseGridSkeleton count={8} />
        ) : error ? (
          <ErrorMessage message={error} />
        ) : !data.courses?.length ? (
          <EmptyState
            title="No courses found"
            description="Try adjusting your search query or selecting a different category."
            action={
              hasFilters ? (
                <Button variant="outline" onClick={clearFilters}>
                  Reset filters
                </Button>
              ) : null
            }
          />
        ) : (
          <>
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm text-text-secondary">
                Showing{" "}
                <span className="font-semibold text-text">{data.total}</span>{" "}
                {data.total === 1 ? "course" : "courses"}
              </p>
            </div>
            <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {data.courses.map((c) => (
                <StaggerItem key={c._id}>
                  <CourseCard course={c} />
                </StaggerItem>
              ))}
            </StaggerContainer>

            {data.totalPages > 1 && (
              <div className="mt-10 flex items-center justify-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page <= 1}
                  onClick={() => setPage(page - 1)}
                >
                  <ChevronLeft size={15} /> Previous
                </Button>
                <span className="rounded-xl border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-text-secondary">
                  Page <span className="text-text">{data.page}</span> of{" "}
                  <span className="text-text">{data.totalPages}</span>
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page >= data.totalPages}
                  onClick={() => setPage(page + 1)}
                >
                  Next <ChevronRight size={15} />
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </PageTransition>
  );
}
