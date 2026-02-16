import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useCourseStore from '../store/useCourseStore';
import useAuthStore from '../store/useAuthStore';
import { Search, PlayCircle, FileText, ChevronRight, BookOpen, Users, PlusCircle, Trash2, Edit2 } from 'lucide-react';

const HomeDashboard = () => {
  const { user } = useAuthStore();
  const { courses, fetchCourses, isLoading, error, clearError } = useCourseStore();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCourse, setActiveCourse] = useState('all');

  const isAdmin = user?.role === 'Admin' || user?.role === 'admin';

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  if (isAdmin) {
    return <AdminPanel courses={courses} isLoading={isLoading} error={error} clearError={clearError} />;
  }

  const allMaterials = courses.flatMap((course) =>
    (course.materials || []).map((m, idx) => ({
      ...m,
      courseId: course._id,
      courseTitle: course.title,
      materialIndex: idx,
      owner: course.owner,
    }))
  );

  const filteredMaterials = activeCourse === 'all'
    ? allMaterials
    : allMaterials.filter(m => m.courseId === activeCourse);

  const searchedMaterials = searchQuery
    ? filteredMaterials.filter(m =>
        m.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.description?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : filteredMaterials;

  const handleSearchSubmit = (e) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      navigate(`/courses?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <div className="space-y-6">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center justify-between">
          <span className="text-sm">{error}</span>
          <button onClick={clearError} className="text-red-500 hover:text-red-700 text-sm font-medium">Dismiss</button>
        </div>
      )}

      <div className="bg-gradient-to-br from-pink-400 via-primary to-secondary rounded-2xl p-6 text-white">
        <h1 className="text-2xl font-bold">Hi, {user?.name || 'Student'}</h1>
        <p className="text-pink-100 text-sm mt-1">What would you like to learn Today?</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search for.."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={handleSearchSubmit}
          className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary shadow-sm"
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold text-gray-900">Courses</h2>
          <Link to="/courses" className="text-sm text-primary font-medium flex items-center gap-0.5">
            See All <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          <button
            onClick={() => setActiveCourse('all')}
            className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${activeCourse === 'all' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            All
          </button>
          {courses.map((course) => (
            <button
              key={course._id}
              onClick={() => setActiveCourse(course._id)}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${activeCourse === course._id ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              {course.title}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold text-gray-900">Latest Materials</h2>
          <span className="text-sm text-gray-400">{searchedMaterials.length} Materials</span>
        </div>

        {isLoading ? (
          <div className="text-center py-10 text-gray-400 text-sm">Loading...</div>
        ) : searchedMaterials.length === 0 ? (
          <div className="bg-white rounded-xl border border-dashed border-gray-200 p-10 text-center text-gray-400 text-sm">
            No materials found.
          </div>
        ) : (
          <div className="space-y-3">
            {searchedMaterials.map((material, idx) => (
              <Link
                key={material._id || idx}
                to={`/courses/${material.courseId}/materials/${material.materialIndex}`}
                state={{ material }}
                className="block bg-white rounded-xl border border-gray-100 p-4 hover:shadow-md hover:border-pink-200 transition-all"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-sm font-bold text-gray-900 truncate">{material.title}</h3>
                      <span className={`flex-shrink-0 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${material.type?.toLowerCase() === 'video' ? 'bg-primary text-white' : 'bg-blue-100 text-blue-600'}`}>
                        {material.type?.toLowerCase() === 'video' ? 'Video' : 'Docs'}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 line-clamp-2 mb-2">
                      {material.description || 'No description available.'}
                    </p>
                    <p className="text-xs text-gray-400">
                      {material.courseTitle}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

/* ─── Admin Panel (stupid simple) ─── */
const AdminPanel = ({ courses, isLoading, error, clearError }) => {
  const totalMaterials = courses.reduce((acc, c) => acc + (c.materials?.length || 0), 0);
  const totalStudents = courses.reduce((acc, c) => acc + (c.students?.length || 0), 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-500 text-sm">Manage your platform</p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center justify-between">
          <span className="text-sm">{error}</span>
          <button onClick={clearError} className="text-red-500 hover:text-red-700 text-sm font-medium">Dismiss</button>
        </div>
      )}

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-gray-100 p-5 text-center">
          <BookOpen className="h-6 w-6 text-primary mx-auto mb-2" />
          <p className="text-2xl font-bold text-gray-900">{courses.length}</p>
          <p className="text-xs text-gray-500">Courses</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-100 p-5 text-center">
          <FileText className="h-6 w-6 text-purple-500 mx-auto mb-2" />
          <p className="text-2xl font-bold text-gray-900">{totalMaterials}</p>
          <p className="text-xs text-gray-500">Materials</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-100 p-5 text-center">
          <Users className="h-6 w-6 text-blue-500 mx-auto mb-2" />
          <p className="text-2xl font-bold text-gray-900">{totalStudents}</p>
          <p className="text-xs text-gray-500">Students</p>
        </div>
      </div>

      <div className="flex gap-3">
        <Link to="/admin/courses" className="flex-1 flex items-center justify-center gap-2 bg-primary hover:bg-secondary text-white font-medium px-4 py-3 rounded-xl transition-colors text-sm">
          <PlusCircle className="h-4 w-4" /> Manage Courses
        </Link>
        <Link to="/admin/materials" className="flex-1 flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-medium px-4 py-3 rounded-xl transition-colors text-sm">
          <FileText className="h-4 w-4" /> Manage Materials
        </Link>
      </div>

      <div>
        <h2 className="text-lg font-bold text-gray-900 mb-3">All Courses</h2>
        {isLoading ? (
          <div className="text-center py-8 text-gray-400 text-sm">Loading...</div>
        ) : courses.length === 0 ? (
          <div className="bg-white rounded-xl border border-dashed border-gray-200 p-8 text-center text-gray-400 text-sm">
            No courses yet. Create one to get started.
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-gray-100 divide-y divide-gray-50">
            {courses.map((course) => (
              <div key={course._id} className="flex items-center justify-between p-4">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-gray-900 truncate">{course.title}</p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {course.materials?.length || 0} materials • {course.students?.length || 0} students • {course.status || 'Active'}
                  </p>
                </div>
                <Link to={`/courses/${course._id}`} className="text-xs text-primary font-medium hover:underline ml-3">
                  View
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomeDashboard;
