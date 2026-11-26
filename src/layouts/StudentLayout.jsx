import { Outlet } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import DashboardSidebar from "../components/dashboard/DashboardSidebar";

const links = [
  { to: "/student/dashboard", label: "Overview", icon: "home", end: true },
  { to: "/student/my-learning", label: "My Learning", icon: "book" },
  { to: "/profile", label: "Profile Settings", icon: "settings" },
];

export default function StudentLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-bg text-text">
      <Navbar />
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col md:flex-row">
        <DashboardSidebar title="Student" links={links} />
        <main className="flex-1 bg-bg p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
