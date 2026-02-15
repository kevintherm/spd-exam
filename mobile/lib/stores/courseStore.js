import { create } from "zustand";
import { courseAPI } from "../api";

export const useCourseStore = create((set, get) => ({
  courses: [],
  selectedCourse: null,
  isLoading: false,
  error: null,

  fetchCourses: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await courseAPI.getCourses();
      set({ courses: response.data.data, isLoading: false });
    } catch (error) {
      set({
        isLoading: false,
        error: error.response?.data?.message || "Failed to fetch courses",
      });
    }
  },

  fetchCourse: async (courseId) => {
    set({ isLoading: true, error: null });
    try {
      const response = await courseAPI.getCourse(courseId);
      set({ selectedCourse: response.data.data, isLoading: false });
    } catch (error) {
      set({
        isLoading: false,
        error: error.response?.data?.message || "Failed to fetch course",
      });
    }
  },
   
  clearError: () => set({ error: null }),
}));
