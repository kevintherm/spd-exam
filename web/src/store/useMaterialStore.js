import { create } from 'zustand';
import { materialAPI, commentAPI } from '../lib/api';

const useMaterialStore = create((set, get) => ({
  materials: [],
  currentMaterial: null,
  comments: [],
  isLoading: false,
  error: null,

  fetchMaterials: async (courseId) => {
    set({ isLoading: true, error: null });
    try {
      const response = await materialAPI.getAll(courseId);
      set({
        materials: response.data,
        isLoading: false,
      });
    } catch (error) {
      set({
        error: error.response?.data?.message || 'Failed to fetch materials',
        isLoading: false,
      });
    }
  },

  fetchMaterialById: async (courseId, materialId) => {
    set({ isLoading: true, error: null });
    try {
      const response = await materialAPI.getById(courseId, materialId);
      set({
        currentMaterial: response.data,
        isLoading: false,
      });
    } catch (error) {
      set({
        error: error.response?.data?.message || 'Failed to fetch material',
        isLoading: false,
      });
    }
  },

  createMaterial: async (courseId, materialData) => {
    set({ isLoading: true, error: null });
    try {
      const response = await materialAPI.create(courseId, materialData);
      set((state) => ({
        materials: [...state.materials, response.data],
        isLoading: false,
      }));
      return { success: true, data: response.data };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to create material';
      set({
        error: errorMessage,
        isLoading: false,
      });
      return { success: false, error: errorMessage };
    }
  },

  updateMaterial: async (courseId, materialId, materialData) => {
    set({ isLoading: true, error: null });
    try {
      const response = await materialAPI.update(courseId, materialId, materialData);
      set((state) => ({
        materials: state.materials.map((material) =>
          material.id === materialId ? response.data : material
        ),
        currentMaterial: state.currentMaterial?.id === materialId ? response.data : state.currentMaterial,
        isLoading: false,
      }));
      return { success: true, data: response.data };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to update material';
      set({
        error: errorMessage,
        isLoading: false,
      });
      return { success: false, error: errorMessage };
    }
  },

  deleteMaterial: async (courseId, materialId) => {
    set({ isLoading: true, error: null });
    try {
      await materialAPI.delete(courseId, materialId);
      set((state) => ({
        materials: state.materials.filter((material) => material.id !== materialId),
        currentMaterial: state.currentMaterial?.id === materialId ? null : state.currentMaterial,
        isLoading: false,
      }));
      return { success: true };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to delete material';
      set({
        error: errorMessage,
        isLoading: false,
      });
      return { success: false, error: errorMessage };
    }
  },

  fetchComments: async (courseId, materialId) => {
    set({ isLoading: true, error: null });
    try {
      const response = await commentAPI.getAll(courseId, materialId);
      set({
        comments: response.data,
        isLoading: false,
      });
    } catch (error) {
      set({
        error: error.response?.data?.message || 'Failed to fetch comments',
        isLoading: false,
      });
    }
  },

  createComment: async (courseId, materialId, commentData) => {
    set({ isLoading: true, error: null });
    try {
      const response = await commentAPI.create(courseId, materialId, commentData);
      set((state) => ({
        comments: [...state.comments, response.data],
        isLoading: false,
      }));
      return { success: true, data: response.data };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to create comment';
      set({
        error: errorMessage,
        isLoading: false,
      });
      return { success: false, error: errorMessage };
    }
  },

  deleteComment: async (courseId, materialId, commentId) => {
    set({ isLoading: true, error: null });
    try {
      await commentAPI.delete(courseId, materialId, commentId);
      set((state) => ({
        comments: state.comments.filter((comment) => comment.id !== commentId),
        isLoading: false,
      }));
      return { success: true };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to delete comment';
      set({
        error: errorMessage,
        isLoading: false,
      });
      return { success: false, error: errorMessage };
    }
  },

  clearError: () => set({ error: null }),
}));

export default useMaterialStore;
