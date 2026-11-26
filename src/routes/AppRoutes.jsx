import { useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import StudentLayout from "../layouts/StudentLayout";
import InstructorLayout from "../layouts/InstructorLayout";
import AdminLayout from "../layouts/AdminLayout";
import { ProtectedRoute, RoleRoute } from "./ProtectedRoute";

import Home from "../pages/public/Home";
import Courses from "../pages/public/Courses";
import Categories from "../pages/public/Categories";
import CourseDetails from "../pages/public/CourseDetails";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import Profile from "../pages/common/Profile";

import StudentDashboard from "../pages/student/Dashboard";
import MyLearning from "../pages/student/MyLearning";
import Learn from "../pages/student/Learn";

import InstructorDashboard from "../pages/instructor/Dashboard";
import MyCourses from "../pages/instructor/MyCourses";
import CourseForm from "../pages/instructor/CourseForm";
import ManageLessons from "../pages/instructor/ManageLessons";

import AdminDashboard from "../pages/admin/Dashboard";
import AdminCategories from "../pages/admin/Categories";
import AdminUsers from "../pages/admin/Users";
import AdminCourses from "../pages/admin/Courses";

function ScrollHandler() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      const scrollToTarget = () => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          return true;
        }
        return false;
      };
      if (!scrollToTarget()) {
        const timer = setTimeout(scrollToTarget, 120);
        return () => clearTimeout(timer);
      }
      return;
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
}

export default function AppRoutes() {
  return (
    <>
      <ScrollHandler />
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="courses" element={<Courses />} />
          <Route path="courses/:id" element={<CourseDetails />} />
          <Route path="categories" element={<Categories />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route
            path="profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
        </Route>

        <Route
          path="student"
          element={
            <ProtectedRoute>
              <RoleRoute roles={["student"]}>
                <StudentLayout />
              </RoleRoute>
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<StudentDashboard />} />
          <Route path="my-learning" element={<MyLearning />} />
        </Route>

        <Route
          path="student/learn/:courseId"
          element={
            <ProtectedRoute>
              <RoleRoute roles={["student"]}>
                <Learn />
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="instructor"
          element={
            <ProtectedRoute>
              <RoleRoute roles={["instructor"]}>
                <InstructorLayout />
              </RoleRoute>
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<InstructorDashboard />} />
          <Route path="courses" element={<MyCourses />} />
          <Route path="courses/create" element={<CourseForm />} />
          <Route path="courses/:id/edit" element={<CourseForm />} />
          <Route path="courses/:id/lessons" element={<ManageLessons />} />
        </Route>

        <Route
          path="admin"
          element={
            <ProtectedRoute>
              <RoleRoute roles={["admin"]}>
                <AdminLayout />
              </RoleRoute>
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="categories" element={<AdminCategories />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="courses" element={<AdminCourses />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
