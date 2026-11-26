import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";
import { getCategories } from "../../features/categories/categoriesApi";

export default function Footer() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    getCategories()
      .then((res) => setCategories((res.data.categories || []).slice(0, 5)))
      .catch(() => {});
  }, []);

  return (
    <footer className="mt-auto border-t border-border bg-bg">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-text"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#10B981]/35 bg-[#10B981]/15 text-accent-text">
              <GraduationCap size={17} />
            </span>
            <span>
              Learn<span className="text-[#10B981]">Hub</span>
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-text-secondary">
            A modern dark-mode learning platform built to help you master real-world skills through structured video lessons and guided progress.
          </p>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-text">
            Navigation
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-text-secondary">
            <li>
              <Link to="/" className="transition hover:text-accent-text">
                Home
              </Link>
            </li>
            <li>
              <Link to="/courses" className="transition hover:text-accent-text">
                Explore Courses
              </Link>
            </li>
            <li>
              <Link to="/categories" className="transition hover:text-accent-text">
                Categories
              </Link>
            </li>
            <li>
              <Link to="/login" className="transition hover:text-accent-text">
                Login
              </Link>
            </li>
            <li>
              <Link to="/register" className="transition hover:text-accent-text">
                Sign Up
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-text">
            Categories
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-text-secondary">
            {categories.length > 0 ? (
              categories.map((cat) => (
                <li key={cat._id}>
                  <Link
                    to={`/courses?categoryId=${cat._id}`}
                    className="transition hover:text-accent-text"
                  >
                    {cat.title}
                  </Link>
                </li>
              ))
            ) : (
              <li>
                <Link to="/categories" className="transition hover:text-accent-text">
                  Browse all topics
                </Link>
              </li>
            )}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-text">
            Platform
          </h4>
          <p className="mt-4 text-sm leading-relaxed text-text-secondary">
            100% free access to published courses, structured sequential lessons, and real-time completion tracking.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs text-accent-text">
            <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
            Free & Open Learning
          </div>
        </div>
      </div>

      <div className="border-t border-border/80 bg-bg-secondary/50 py-5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-xs text-muted sm:flex-row sm:px-6">
          <span>© {new Date().getFullYear()} LearnHub. All rights reserved.</span>
          <span>Crafted for focused, distraction-free learning.</span>
        </div>
      </div>
    </footer>
  );
}
