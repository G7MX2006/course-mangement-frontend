import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, ExternalLink, FolderKanban, Users } from "lucide-react";
import { getCategories } from "../../features/categories/categoriesApi";
import { getCourses } from "../../features/courses/coursesApi";
import { getUsers } from "../../features/users/usersApi";
import Button from "../../components/common/Button";
import DashboardCard from "../../components/common/DashboardCard";
import { PageTransition } from "../../components/common/Motion";

export default function AdminDashboard() {
  const [counts, setCounts] = useState({ categories: "—", users: "—", courses: "—" });

  useEffect(() => {
    Promise.all([
      getCategories().catch(() => null),
      getUsers({ limit: 1 }).catch(() => null),
      getCourses({ limit: 1 }).catch(() => null),
    ]).then(([catRes, userRes, courseRes]) => {
      setCounts({
        categories: catRes?.data?.categories?.length ?? "—",
        users: userRes?.data?.total ?? userRes?.data?.users?.length ?? "—",
        courses: courseRes?.data?.total ?? courseRes?.data?.courses?.length ?? "—",
      });
    });
  }, []);

  const cards = [
    {
      to: "/admin/categories",
      title: "Categories",
      desc: "Create, edit, and organize learning topics across the platform.",
      icon: FolderKanban,
    },
    {
      to: "/admin/users",
      title: "Users",
      desc: "Manage user roles, account statuses, and platform permissions.",
      icon: Users,
    },
    {
      to: "/admin/courses",
      title: "Courses",
      desc: "Inspect published courses and review the active catalog.",
      icon: BookOpen,
    },
  ];

  return (
    <PageTransition>
      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-accent-text">
              Admin Control Center
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-text sm:text-3xl">
              Admin Overview
            </h1>
            <p className="mt-1 text-sm text-text-secondary">
              Manage categories, users, and published platform content.
            </p>
          </div>
          <Link to="/courses">
            <Button variant="outline" size="sm">
              Public Catalog <ExternalLink size={14} />
            </Button>
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <DashboardCard label="Categories" value={counts.categories} icon={FolderKanban} />
          <DashboardCard label="Total Users" value={counts.users} icon={Users} />
          <DashboardCard label="Published Courses" value={counts.courses} icon={BookOpen} />
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          {cards.map((card) => (
            <Link
              key={card.to}
              to={card.to}
              className="group glow-card glow-card-hover flex flex-col rounded-2xl border border-border bg-card p-6 transition duration-300 hover:-translate-y-1"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#10B981]/30 bg-[#10B981]/10 text-accent-text transition group-hover:bg-[#10B981] group-hover:text-[#080B0A]">
                <card.icon size={20} />
              </div>
              <h3 className="mt-4 text-lg font-bold text-text group-hover:text-accent-text">
                {card.title}
              </h3>
              <p className="mt-1.5 flex-1 text-sm text-text-secondary">{card.desc}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-accent-text">
                Open {card.title} <ArrowRight size={13} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
