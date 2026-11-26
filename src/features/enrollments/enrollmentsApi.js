import api from "../../services/api";

export const enroll = (courseId) => api.post(`/enrollments/${courseId}`);
export const getMyEnrollments = () => api.get("/enrollments/my-courses");
export const getEnrollment = (courseId) => api.get(`/enrollments/${courseId}`);
export const cancelEnrollment = (courseId) => api.delete(`/enrollments/${courseId}`);
