import axios from "axios";
import { Platform } from "react-native";

 
const getBaseURL = () => {
  let url = process.env.EXPO_PUBLIC_API_URL || "http://localhost:3000/api";
  
  if (Platform.OS === "android" && url.includes("localhost")) {
    url = url.replace("localhost", "10.0.2.2");
  }
  
  return url;
};

const API_BASE_URL = getBaseURL();

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  async (config) => {
    try {
      const { useAuthStore } = require("./stores/authStore");
      const token = useAuthStore.getState().token;
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (e) {
      console.warn("Failed to attach token", e);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

 
export const userAPI = {
  getUsers: () => api.get("/users"),
  createUser: (userData) => api.post("/users", userData),
  authenticate: (credentials) => api.post("/users/authenticate", credentials),
};

 
export const courseAPI = {
  getCourses: () => api.get("/courses"),
  createCourse: (courseData) => api.post("/courses", courseData),
  getCourse: (courseId) => api.get(`/courses/${courseId}`),
  updateCourse: (courseId, courseData) =>
    api.put(`/courses/${courseId}`, courseData),
  deleteCourse: (courseId) => api.delete(`/courses/${courseId}`),
};

 
export const materialAPI = {
   
  getMaterials: (courseId) => api.get(`/courses/${courseId}/materials`).then(res => ({ data: res.data || [] })),
   
  createMaterial: (courseId, materialData) =>
    api.post(`/courses/${courseId}/materials`, materialData),
   
  getMaterial: (courseId, materialId) =>
    api.get(`/courses/${courseId}`).then(res => {
      const material = res.data.materials?.find(m => m._id === materialId);
      return { data: material };
    }),
   
  updateMaterial: (courseId, materialId, materialData) =>
    api.put(`/courses/${courseId}/materials/${materialId}`, materialData),
   
  deleteMaterial: (courseId, materialId) =>
    api.delete(`/courses/${courseId}/materials/${materialId}`),
};



export default api;
