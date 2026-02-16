import React, { useEffect, useState } from 'react';
import useCourseStore from '../store/useCourseStore';
import useMaterialStore from '../store/useMaterialStore';
import { Plus, Edit2, Trash2, Search } from 'lucide-react';

const AdminMaterials = () => {
  const { courses, fetchCourses, error: courseError, clearError: clearCourseError } = useCourseStore();
  const { materials, fetchMaterials, createMaterial, updateMaterial, deleteMaterial, error: materialError, clearError: clearMaterialError } = useMaterialStore();
  
  const [selectedCourseId, setSelectedCourseId] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMaterial, setEditingMaterial] = useState(null);
  const [formData, setFormData] = useState({ title: '', description: '', type: 'Document', url: '' });
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  useEffect(() => {
    if (courses.length > 0 && !selectedCourseId) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setSelectedCourseId(courses[0]._id);
    }
  }, [courses, selectedCourseId]);

  useEffect(() => {
    if (selectedCourseId) {
        fetchMaterials(selectedCourseId);
    }
  }, [selectedCourseId, fetchMaterials]);

  const handleOpenModal = (material = null) => {
    if (material) {
      setEditingMaterial(material);
      setFormData({ 
          title: material.title, 
          description: material.description, 
          type: material.type, 
          url: material.url || '' 
      });
    } else {
      setEditingMaterial(null);
      setFormData({ title: '', description: '', type: 'Video', url: '' });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedCourseId) return;

    if (editingMaterial) {
      await updateMaterial(selectedCourseId, editingMaterial._id || editingMaterial.id, formData);
    } else {
      await createMaterial(selectedCourseId, formData);
    }
    setIsModalOpen(false);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this material?')) {
      await deleteMaterial(selectedCourseId, id);
    }
  };

  return (
    <div className="space-y-6">
       <div className="flex justify-between items-center">
        <div>
           <h1 className="text-2xl font-bold text-gray-900">Materials</h1>
           <p className="text-gray-500">Manage course materials</p>
        </div>
        <button onClick={() => handleOpenModal()} className="flex items-center gap-2 bg-primary hover:bg-secondary text-white px-4 py-2 rounded-lg transition-colors">
            <Plus className="h-5 w-5" />
            <span>Add Material</span>
        </button>
      </div>

      {(courseError || materialError) && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center justify-between">
          <span className="text-sm">{courseError || materialError}</span>
          <button onClick={() => { clearCourseError(); clearMaterialError(); }} className="text-red-500 hover:text-red-700 text-sm font-medium">Dismiss</button>
        </div>
      )}

      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex items-center gap-4">
          <label className="text-sm font-medium text-gray-700">Select Course:</label>
          <select 
             className="block w-64 pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm rounded-md border"
             value={selectedCourseId}
             onChange={(e) => setSelectedCourseId(e.target.value)}
          >
              {courses.map(course => (
                  <option key={course._id} value={course._id}>{course.title}</option>
              ))}
          </select>
      </div>

      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                  type="text"
                  placeholder="Search materials by title or description..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary focus:border-primary"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
              />
          </div>
      </div>

      <div className="bg-white shadow rounded-lg overflow-hidden border border-gray-100">
        <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {materials
                  .filter(material => {
                    if (!searchQuery.trim()) return true;
                    const query = searchQuery.toLowerCase();
                    return (
                      material.title.toLowerCase().includes(query) ||
                      material.description.toLowerCase().includes(query)
                    );
                  })
                  .map((material) => (
                  <tr key={material._id || material.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                       {material.type?.toLowerCase() === 'video' ? 
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">Video</span> : 
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">Document</span>
                       }
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{material.title}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-500 line-clamp-1">{material.description}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button onClick={() => handleOpenModal(material)} className="text-indigo-600 hover:text-indigo-900 mr-4">
                          <Edit2 className="h-4 w-4" />
                      </button>
                      <button onClick={() => handleDelete(material._id || material.id)} className="text-red-600 hover:text-red-900">
                          <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
                {materials.filter(material => {
                    if (!searchQuery.trim()) return true;
                    const query = searchQuery.toLowerCase();
                    return (
                      material.title.toLowerCase().includes(query) ||
                      material.description.toLowerCase().includes(query)
                    );
                  }).length === 0 && (
                    <tr>
                        <td colSpan="4" className="px-6 py-12 text-center text-gray-500">
                            {searchQuery.trim() ? 'No materials found matching your search.' : 'No materials found for this course.'}
                        </td>
                    </tr>
                )}
              </tbody>
            </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
             <h2 className="text-xl font-bold mb-4">{editingMaterial ? 'Edit Material' : 'Add New Material'}</h2>
             <form onSubmit={handleSubmit} className="space-y-4">
                 <div>
                     <label className="block text-sm font-medium text-gray-700">Type</label>
                     <select 
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-2 border"
                        value={formData.type}
                        onChange={(e) => setFormData({...formData, type: e.target.value})}
                     >
                         <option value="Document">Document</option>
                         <option value="Video">Video</option>
                     </select>
                 </div>
                 <div>
                     <label className="block text-sm font-medium text-gray-700">Title</label>
                     <input 
                        type="text" 
                        required 
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-2 border"
                        value={formData.title}
                        onChange={(e) => setFormData({...formData, title: e.target.value})}
                     />
                 </div>
                 <div>
                     <label className="block text-sm font-medium text-gray-700">URL / Link</label>
                     <input 
                        type="text" 
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-2 border"
                        placeholder="https://..."
                        value={formData.url}
                        onChange={(e) => setFormData({...formData, url: e.target.value})}
                     />
                 </div>
                 <div>
                     <label className="block text-sm font-medium text-gray-700">Description</label>
                     <textarea 
                        rows={3}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-2 border"
                        value={formData.description}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                     />
                 </div>
                 <div className="flex justify-end gap-3 mt-6">
                     <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
                         Cancel
                     </button>
                     <button type="submit" className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-secondary">
                         {editingMaterial ? 'Save Changes' : 'Create Material'}
                     </button>
                 </div>
             </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminMaterials;
