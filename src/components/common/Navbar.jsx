import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  ChevronDown,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Settings,
  Sun,
  X,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import { fullName, userInitials } from "../../utils/helpers";
import Button from "./Button";
import Dropdown from "./Dropdown";

export default function Navbar() {
  const { user, isAuthenticated, logout, isStudent, isInstructor, isAdmin } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [homeSection, setHomeSection] = useState("home");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const updateScrollState = () => {
      const y = window.scrollY;
      setScrolled(y > 18);

      if (location.pathname === "/") {
        const triggerY = 200;
        const aboutEl = document.getElementById("about");
        const categoriesEl = document.getElementById("home-categories");
        const coursesEl = document.getElementById("featured-courses");
        const nearBottom =
          window.innerHeight + y >= document.documentElement.scrollHeight - 100;

        if (aboutEl && (aboutEl.getBoundingClientRect().top <= triggerY || nearBottom)) {
          setHomeSection("about");
        } else if (categoriesEl && categoriesEl.getBoundingClientRect().top <= triggerY) {
          setHomeSection("categories");
        } else if (coursesEl && coursesEl.getBoundingClientRect().top <= triggerY) {
          setHomeSection("courses");
        } else {
          setHomeSection("home");
        }
      }
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [location.pathname, location.hash]);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  const handleLogout = async () => {
    await logout();
    navigate("/");
    setOpen(false);
  };

  const dashLink = isAdmin
    ? "/admin/dashboard"
    : isInstructor
      ? "/instructor/dashboard"
      : "/student/dashboard";

  const isHome = location.pathname === "/";

  const handleHomeClick = (e) => {
    if (isHome) {
      e.preventDefault();
      if (location.hash) navigate("/", { replace: true });
      window.scrollTo({ top: 0, behavior: "smooth" });
      setHomeSection("home");
      setOpen(false);
    }
  };

  const handleAboutClick = (e) => {
    if (isHome) {
      e.preventDefault();
      const el = document.getElementById("about");
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
      setHomeSection("about");
      setOpen(false);
    }
  };

  const navItems = [
    {
      label: "Home",
      to: "/",
      active: isHome && homeSection === "home",
      onClick: handleHomeClick,
    },
    {
      label: "Explore Courses",
      to: "/courses",
      active:
        location.pathname.startsWith("/courses") ||
        (isHome && homeSection === "courses"),
    },
    {
      label: "Categories",
      to: "/categories",
      active:
        location.pathname.startsWith("/categories") ||
        (isHome && homeSection === "categories"),
    },
    {
      label: "About",
      to: "/#about",
      active: isHome && homeSection === "about",
      onClick: handleAboutClick,
    },
  ];

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-300 ${
        scrolled || !isHome
          ? "border-border bg-bg/90 backdrop-blur-xl shadow-lg shadow-black/15"
          : "border-transparent bg-bg/55 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          to="/"
          onClick={handleHomeClick}
          className="group flex items-center gap-2.5 text-lg font-bold tracking-tight text-text"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#10B981]/35 bg-gradient-to-br from-[#10B981]/25 to-[#059669]/10 text-[#10B981] transition group-hover:border-[#10B981]/60">
            <GraduationCap size={19} />
          </span>
          <span>
            Learn<span className="text-[#10B981]">Hub</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              onClick={item.onClick}
              className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                item.active
                  ? "text-text"
                  : "text-text-secondary hover:text-text"
              }`}
            >
              <span>{item.label}</span>
              {item.active && (
                <motion.span
                  layoutId="navbar-active-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-x-3 -bottom-[1px] h-0.5 rounded-full bg-gradient-to-r from-[#059669] via-[#10B981] to-[#34D399]"
                />
              )}
            </Link>
          ))}

          {isStudent && (
            <NavLink
              to="/student/my-learning"
              className={({ isActive }) =>
                `relative rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                  isActive
                    ? "text-text"
                    : "text-text-secondary hover:text-text"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>My Learning</span>
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-x-3 -bottom-[1px] h-0.5 rounded-full bg-gradient-to-r from-[#059669] via-[#10B981] to-[#34D399]"
                    />
                  )}
                </>
              )}
            </NavLink>
          )}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-border bg-card text-text-secondary transition hover:border-[#10B981]/50 hover:text-primary"
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {isAuthenticated ? (
            <Dropdown
              trigger={
                <button
                  type="button"
                  className="flex items-center gap-2.5 rounded-xl border border-border bg-card px-2.5 py-1.5 text-sm font-medium text-text transition hover:border-[#10B981]/50 hover:bg-surface"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#10B981] to-[#059669] text-xs font-bold text-[#080B0A]">
                    {userInitials(user)}
                  </span>
                  <span className="max-w-[120px] truncate">{user?.firstName}</span>
                  <ChevronDown size={15} className="text-muted" />
                </button>
              }
            >
              <div className="border-b border-border px-3 py-2">
                <p className="truncate text-sm font-semibold text-text">
                  {fullName(user)}
                </p>
                <p className="mt-0.5 text-[11px] font-medium uppercase tracking-wider text-[#10B981]">
                  {user?.role}
                </p>
              </div>
              <div className="py-1">
                <Link
                  to={dashLink}
                  className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-text-secondary transition hover:bg-surface hover:text-text"
                >
                  <LayoutDashboard size={15} className="text-[#10B981]" />
                  Dashboard
                </Link>
                {isStudent && (
                  <Link
                    to="/student/my-learning"
                    className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-text-secondary transition hover:bg-surface hover:text-text"
                  >
                    <BookOpen size={15} className="text-[#10B981]" />
                    My Learning
                  </Link>
                )}
                <Link
                  to="/profile"
                  className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-text-secondary transition hover:bg-surface hover:text-text"
                >
                  <Settings size={15} className="text-[#10B981]" />
                  Profile Settings
                </Link>
              </div>
              <div className="border-t border-border pt-1">
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm text-red-500 transition hover:bg-red-500/10"
                >
                  <LogOut size={15} />
                  Logout
                </button>
              </div>
            </Dropdown>
          ) : (
            <>
              <Link to="/login">
                <Button variant="ghost" size="sm">
                  Login
                </Button>
              </Link>
              <Link to="/register">
                <Button size="sm" className="rounded-full px-5">
                  Sign Up
                </Button>
              </Link>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-card text-text-secondary transition hover:border-[#10B981]/50 hover:text-primary"
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            type="button"
            className="rounded-xl border border-border bg-card p-2 text-text transition hover:border-[#10B981]/50"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle Menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden border-t border-border bg-bg-secondary md:hidden"
          >
            <div className="flex flex-col gap-1.5 px-4 py-4">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={item.onClick}
                  className={`rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                    item.active
                      ? "bg-[#10B981]/15 text-[#10B981]"
                      : "text-text-secondary hover:bg-surface hover:text-text"
                  }`}
                >
                  {item.label}
                </Link>
              ))}

              {isAuthenticated ? (
                <>
                  <div className="my-2 border-t border-border" />
                  <NavLink
                    to={dashLink}
                    className={({ isActive }) =>
                      `flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium ${
                        isActive
                          ? "bg-[#10B981]/15 text-[#10B981]"
                          : "text-text-secondary hover:bg-surface hover:text-text"
                      }`
                    }
                  >
                    <LayoutDashboard size={16} /> Dashboard
                  </NavLink>
                  {isStudent && (
                    <NavLink
                      to="/student/my-learning"
                      className={({ isActive }) =>
                        `flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium ${
                          isActive
                            ? "bg-[#10B981]/15 text-[#10B981]"
                            : "text-text-secondary hover:bg-surface hover:text-text"
                        }`
                      }
                    >
                      <BookOpen size={16} /> My Learning
                    </NavLink>
                  )}
                  <NavLink
                    to="/profile"
                    className={({ isActive }) =>
                      `flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium ${
                        isActive
                          ? "bg-[#10B981]/15 text-[#10B981]"
                          : "text-text-secondary hover:bg-surface hover:text-text"
                      }`
                    }
                  >
                    <Settings size={16} /> Profile Settings
                  </NavLink>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="mt-1 flex items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-red-500 hover:bg-red-500/10"
                  >
                    <LogOut size={16} /> Logout
                  </button>
                </>
              ) : (
                <div className="mt-2 flex gap-2.5 border-t border-border pt-3">
                  <Link to="/login" className="flex-1">
                    <Button variant="outline" className="w-full">
                      Login
                    </Button>
                  </Link>
                  <Link to="/register" className="flex-1">
                    <Button className="w-full">Sign Up</Button>
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
