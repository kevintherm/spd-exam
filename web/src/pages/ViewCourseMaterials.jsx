import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import useCourseStore from '../store/useCourseStore';
import useMaterialStore from '../store/useMaterialStore';
import { PlayCircle, FileText, ArrowLeft, Download } from 'lucide-react';

const ViewCourseMaterials = () => {
  const { courseId } = useParams();
  const { currentCourse, fetchCourseById } = useCourseStore();
  const { materials, fetchMaterials, isLoading } = useMaterialStore();

  useEffect(() => {
    if (courseId) {
      fetchCourseById(courseId);
      fetchMaterials(courseId);
    }
  }, [courseId, fetchCourseById, fetchMaterials]);

  if (isLoading) {
    return <div className="text-center py-10">Loading materials...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
          <Link to="/courses" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <ArrowLeft className="h-5 w-5 text-gray-600" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{currentCourse?.title || 'Course Materials'}</h1>
            <p className="text-gray-500">Browse learning resources</p>
          </div>
      </div>

      <div className="bg-white shadow overflow-hidden sm:rounded-md border border-gray-100">
        <ul className="divide-y divide-gray-200">
          {materials.map((material, index) => (
            <li key={material._id || index}>
              <Link
                to={`/courses/${courseId}/materials/${index}`}
                state={{ material, allMaterials: materials }}
                className="block hover:bg-gray-50 transition-colors"
              >
                <div className="px-4 py-4 sm:px-6 flex items-center justify-between">
                   <div className="flex items-center gap-4">
                       <div className={`p-2 rounded-lg ${material.type?.toLowerCase() === 'video' ? 'bg-blue-50 text-blue-600' : 'bg-orange-50 text-orange-600'}`}>
                           {material.type?.toLowerCase() === 'video' ? <PlayCircle className="h-6 w-6" /> : <FileText className="h-6 w-6" />}
                       </div>
                       <div>
                           <div className="text-sm font-medium text-primary truncate">{material.title}</div>
                           <div className="text-sm text-gray-500">
                               {material.type?.toLowerCase() === 'video' ? 'Video Lecture' : 'Document/PDF'}
                           </div>
                       </div>
                   </div>
                   <div className="flex items-center text-sm text-gray-500">
                       <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                         View
                       </span>
                   </div>
                </div>
              </Link>
            </li>
          ))}
          {materials.length === 0 && (
             <li className="px-4 py-12 text-center text-gray-500">
                 No materials found for this course.
             </li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default ViewCourseMaterials;
