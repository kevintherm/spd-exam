import { create } from 'zustand';
import { materialAPI } from '../lib/api';

const useMaterialStore = create((set, get) => ({
  materials: [],
  selectedMaterial: null,
  currentMaterial: null,
  isLoading: false,
  error: null,

  fetchMaterials: async (courseId) => {
    set({ isLoading: true, error: null });
    try {
      const response = await materialAPI.getAll(courseId);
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
      const promises = courses.map(course => materialAPI.getAll(course._id || course.id));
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
      const response = await materialAPI.getAll(courseId);
      const rawMaterials = response.data.data || response.data || [];
      const materials = Array.isArray(rawMaterials) ? rawMaterials.map(m => ({
        ...m,
        id: m._id,
        courseId: courseId,
        thumbnailUrl: m.url,
      })) : [];

      const foundMaterial = materials.find(m => String(m.id) === String(materialId));

      if (!foundMaterial) {
         throw new Error('Material not found');
      }

      set({ 
        selectedMaterial: foundMaterial, 
        currentMaterial: foundMaterial,
        isLoading: false 
      });
    } catch (error) {
      set({
        isLoading: false,
        error: error.response?.data?.message || "Failed to fetch material",
      });
    }
  },
  
  createMaterial: async (courseId, materialData) => {
    set({ isLoading: true, error: null });
    try {
      const response = await materialAPI.create(courseId, materialData);
      const newData = response.data.data || response.data;
      const formatted = { ...newData, id: newData._id };
      
      set((state) => ({
        materials: [...state.materials, formatted],
        isLoading: false,
      }));
      return { success: true, data: formatted };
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
      const newData = response.data.data || response.data;
      const formatted = { ...newData, id: newData._id };

      set((state) => ({
        materials: state.materials.map((material) =>
          material.id === materialId ? formatted : material
        ),
        selectedMaterial: state.selectedMaterial?.id === materialId ? formatted : state.selectedMaterial,
        currentMaterial: state.currentMaterial?.id === materialId ? formatted : state.currentMaterial,
        isLoading: false,
      }));
      return { success: true, data: formatted };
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
        selectedMaterial: state.selectedMaterial?.id === materialId ? null : state.selectedMaterial,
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
  
  fetchMaterialById: async (courseId, materialId) => {
      return get().fetchMaterial(courseId, materialId);
  },

  clearError: () => set({ error: null }),
}));

export default useMaterialStore;
