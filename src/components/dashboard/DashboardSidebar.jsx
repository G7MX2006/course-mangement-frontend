import { NavLink } from "react-router-dom";
import {
  BookOpen,
  FolderKanban,
  Home,
  ListChecks,
  PlusCircle,
  Settings,
  Users,
} from "lucide-react";

const icons = {
  home: Home,
  book: BookOpen,
  users: Users,
  folder: FolderKanban,
  plus: PlusCircle,
  list: ListChecks,
  settings: Settings,
};

export default function DashboardSidebar({ title, links }) {
  return (
    <aside className="w-full shrink-0 border-b border-border bg-bg-secondary md:w-64 md:border-b-0 md:border-r">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#10B981] shadow-[0_0_8px_rgba(16,185,129,0.7)]" />
          <h2 className="text-xs font-bold uppercase tracking-widest text-text-secondary">
            {title} Workspace
          </h2>
        </div>
      </div>
      <nav className="flex gap-1.5 overflow-x-auto p-3 md:flex-col">
        {links.map((link) => {
          const Icon = icons[link.icon] || Home;
          return (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `flex items-center gap-3 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "border border-[#10B981]/30 bg-gradient-to-r from-[#10B981]/15 to-transparent text-accent-text shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
                    : "border border-transparent text-text-secondary hover:bg-surface hover:text-text"
                }`
              }
            >
              <Icon size={16} className="shrink-0" />
              <span>{link.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
