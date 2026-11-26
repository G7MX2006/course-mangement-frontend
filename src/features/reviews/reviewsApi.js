import api from "../../services/api";

export const getCourseReviews = (courseId, params) =>
  api.get(`/reviews/course/${courseId}`, { params });
export const createReview = (data) => api.post("/reviews", data);
export const updateReview = (id, data) => api.patch(`/reviews/${id}`, data);
export const deleteReview = (id) => api.delete(`/reviews/${id}`);
