import api from "../../services/api";

export const getCourses = (params) => api.get("/courses", { params });
export const getCourse = (id) => api.get(`/courses/${id}`);
export const getMyCourses = () => api.get("/courses/my-courses");
export const createCourse = (data) => api.post("/courses", data);
export const updateCourse = (id, data) => api.patch(`/courses/${id}`, data);
export const updateCourseStatus = (id, status) =>
  api.patch(`/courses/${id}/status`, { status });
export const deleteCourse = (id) => api.delete(`/courses/${id}`);
