import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import useCourseStore from '../store/useCourseStore';
import { Book, Users } from 'lucide-react';

const ViewCourses = () => {
  const { courses, fetchCourses, isLoading } = useCourseStore();

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  if (isLoading) {
    return <div className="text-center py-10">Loading courses...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
           <h1 className="text-2xl font-bold text-gray-900">Courses</h1>
           <p className="text-gray-500">Explore available courses</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <Link
            key={course._id}
            to={`/courses/${course._id}`}
            className="block group bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-200 border border-gray-100 overflow-hidden"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 bg-pink-50 rounded-lg group-hover:bg-pink-100 transition-colors">
                  <Book className="h-6 w-6 text-primary" />
                </div>
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${course.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                  {course.status || 'Active'}
                </span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">{course.title}</h3>
              <p className="text-sm text-gray-500 line-clamp-2 mb-4">
                {course.description || 'No description available.'}
              </p>
              
              <div className="flex items-center text-sm text-gray-400">
                  <Users className="h-4 w-4 mr-1" />
                  <span>{course.students_count || 0} Students</span>
              </div>
            </div>
            <div className="bg-gray-50 px-6 py-3 border-t border-gray-100">
               <span className="text-sm font-medium text-primary group-hover:text-secondary">View Materials &rarr;</span>
            </div>
          </Link>
        ))}
        {courses.length === 0 && (
             <div className="col-span-full text-center py-12 text-gray-500 bg-white rounded-lg border border-dashed border-gray-300">
                 No courses available at the moment.
             </div>
        )}
      </div>
    </div>
  );
};

export default ViewCourses;
