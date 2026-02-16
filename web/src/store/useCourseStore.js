import { create } from 'zustand';
import { courseAPI } from '../lib/api';

const useCourseStore = create((set) => ({
  courses: [],
  currentCourse: null,
  isLoading: false,
  error: null,

  fetchCourses: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await courseAPI.getAll();
      set({
        courses: response.data.data,
        isLoading: false,
      });
    } catch (error) {
      set({
        error: error.response?.data?.message || 'Failed to fetch courses',
        isLoading: false,
      });
    }
  },

  fetchCourseById: async (courseId) => {
    set({ isLoading: true, error: null });
    try {
      const response = await courseAPI.getById(courseId);
      set({
        currentCourse: response.data.data,
        isLoading: false,
      });
    } catch (error) {
      set({
        error: error.response?.data?.message || 'Failed to fetch course',
        isLoading: false,
      });
    }
  },

  createCourse: async (courseData) => {
    set({ isLoading: true, error: null });
    try {
      const response = await courseAPI.create(courseData);
      set((state) => ({
        courses: [...state.courses, response.data.data],
        isLoading: false,
      }));
      return { success: true, data: response.data.data };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to create course';
      set({
        error: errorMessage,
        isLoading: false,
      });
      return { success: false, error: errorMessage };
    }
  },

  updateCourse: async (courseId, courseData) => {
    set({ isLoading: true, error: null });
    try {
      const response = await courseAPI.update(courseId, courseData);
      set((state) => ({
        courses: state.courses.map((course) =>
          course._id === courseId ? response.data.data : course
        ),
        currentCourse: state.currentCourse?._id === courseId ? response.data.data : state.currentCourse,
        isLoading: false,
      }));
      return { success: true, data: response.data.data };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to update course';
      set({
        error: errorMessage,
        isLoading: false,
      });
      return { success: false, error: errorMessage };
    }
  },

  deleteCourse: async (courseId) => {
    set({ isLoading: true, error: null });
    try {
      await courseAPI.delete(courseId);
      set((state) => ({
        courses: state.courses.filter((course) => course._id !== courseId),
        currentCourse: state.currentCourse?._id === courseId ? null : state.currentCourse,
        isLoading: false,
      }));
      return { success: true };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to delete course';
      set({
        error: errorMessage,
        isLoading: false,
      });
      return { success: false, error: errorMessage };
    }
  },

  clearError: () => set({ error: null }),
}));

export default useCourseStore;
