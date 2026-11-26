import { Outlet } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import DashboardSidebar from "../components/dashboard/DashboardSidebar";

const links = [
  { to: "/instructor/dashboard", label: "Overview", icon: "home", end: true },
  { to: "/instructor/courses", label: "My Courses", icon: "book" },
  { to: "/instructor/courses/create", label: "Create Course", icon: "plus" },
  { to: "/profile", label: "Profile Settings", icon: "settings" },
];

export default function InstructorLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-bg text-text">
      <Navbar />
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col md:flex-row">
        <DashboardSidebar title="Instructor" links={links} />
        <main className="flex-1 bg-bg p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
