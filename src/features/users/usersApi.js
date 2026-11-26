import api from "../../services/api";

export const getProfile = () => api.get("/users/me");
export const updateProfile = (data) => api.patch("/users/me", data);
export const changePassword = (data) => api.patch("/users/me/password", data);
export const getUsers = (params) => api.get("/users", { params });
export const getUser = (id) => api.get(`/users/${id}`);
export const updateUserRole = (id, role) => api.patch(`/users/${id}/role`, { role });
export const updateUserStatus = (id, status) =>
  api.patch(`/users/${id}/status`, { status });
export const deactivateUser = (id) => api.delete(`/users/${id}`);
