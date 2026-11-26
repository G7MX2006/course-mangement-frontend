import api from "../../services/api";

export const getCourseLessons = (courseId) => api.get(`/lessons/course/${courseId}`);
export const getLesson = (id) => api.get(`/lessons/${id}`);
export const createLesson = (data) => api.post("/lessons", data);
export const updateLesson = (id, data) => api.patch(`/lessons/${id}`, data);
export const deleteLesson = (id) => api.delete(`/lessons/${id}`);
export const completeLesson = (id) => api.patch(`/lessons/${id}/complete`);
