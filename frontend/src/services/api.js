import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL ,
  headers: {
    "Content-Type": "application/json",
  },
});

export const getAllUsers = async () => {
  try {
    const response = await api.get("/api/users");
    return response.data;
  } catch (error) {
    console.log("Error fetching users:", error);
  }
};

export const getUserById = async (id) => {
  try {
    const response = await api.get(`/api/users/${id}`);
    return response.data;
  } catch (error) {
    console.log("Error fetching user:", error);
  }
};

export const createUser = async (userData) => {
  try {
    const response = await api.post(`/api/users`, userData);
    return response.data;
  } catch (error) {
    console.log("Error creating user:", error);
  }
};

export const updateUser = async (id, userData) => {
  try {
    const response = await api.put(`/api/users/${id}`, userData);
    return response.data;
  } catch (error) {
    console.log("Error updating user:", error);
  }
};

export const deleteUser = async (id) => {
  try {
    const response = await api.delete(`/api/users/${id}`);
    return response.data;
  } catch (error) {
    console.log("Error deleting user:", error);
  }
};

export default api;
