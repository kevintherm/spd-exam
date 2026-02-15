import { create } from "zustand";
import { materialAPI } from "../api";

export const useMaterialStore = create((set, get) => ({
  materials: [],
  selectedMaterial: null,
  isLoading: false,
  error: null,

  fetchMaterials: async (courseId) => {
    set({ isLoading: true, error: null });
    try {
      const response = await materialAPI.getMaterials(courseId);
      const rawMaterials = response.data.data || response.data || [];
      const materials = Array.isArray(rawMaterials) ? rawMaterials.map(m => ({
        ...m,
        id: m._id,
        courseId: courseId,
        thumbnailUrl: m.url,
      })) : [];
      set({ materials, isLoading: false });
    } catch (error) {
      set({
        isLoading: false,
        error: error.response?.data?.message || "Failed to fetch materials",
      });
    }
  },

  fetchAllMaterials: async (courses) => {
    set({ isLoading: true, error: null });
    try {
      const promises = courses.map(course => materialAPI.getMaterials(course._id || course.id));
      const responses = await Promise.all(promises);
      
      const allMaterials = responses.flatMap((response, index) => {
        const courseId = courses[index]._id || courses[index].id;
        const rawMaterials = response.data.data || response.data || [];
        return Array.isArray(rawMaterials) ? rawMaterials.map(m => ({
          ...m,
          id: m._id,
          courseId: courseId,
          thumbnailUrl: m.url,
        })) : [];
      });
      
      set({ materials: allMaterials, isLoading: false });
    } catch (error) {
      set({
        isLoading: false,
        error: error.response?.data?.message || "Failed to fetch all materials",
      });
    }
  },

  fetchMaterial: async (courseId, materialId) => {
    set({ isLoading: true, error: null });
    try {
      const response = await materialAPI.getMaterial(courseId, materialId);
      const material = response.data ? {
        ...response.data,
        id: response.data._id,
        courseId: courseId,
        thumbnailUrl: response.data.url,
      } : null;
      set({ selectedMaterial: material, isLoading: false });
    } catch (error) {
      set({
        isLoading: false,
        error: error.response?.data?.message || "Failed to fetch material",
      });
    }
  },

  clearError: () => set({ error: null }),
}));
