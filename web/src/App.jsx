import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import HomeDashboard from './pages/HomeDashboard';
import ViewCourses from './pages/ViewCourses';
import ViewCourseMaterials from './pages/ViewCourseMaterials';
import ViewMaterial from './pages/ViewMaterial';
import AdminDashboard from './pages/AdminDashboard';
import AdminCourses from './pages/AdminCourses';
import AdminMaterials from './pages/AdminMaterials';
import useAuthStore from './store/useAuthStore';

const ProtectedRoute = ({ children, requireAdmin = false }) => {
  const { isAuthenticated, user } = useAuthStore();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requireAdmin) {
     const role = user?.role || '';
     if (role !== 'Admin' && role !== 'admin') {
         return <Navigate to="/dashboard" replace />;
     }
  }

  return children;
};

const PublicRoute = ({ children }) => {
  const { isAuthenticated } = useAuthStore();
  
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Landing />} />
          
          <Route path="/login" element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          } />
          
          <Route path="/register" element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          } />
          
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <HomeDashboard />
            </ProtectedRoute>
          } />
          
          <Route path="/courses" element={
            <ProtectedRoute>
              <ViewCourses />
            </ProtectedRoute>
          } />

          <Route path="/courses/:courseId" element={
            <ProtectedRoute>
              <ViewCourseMaterials />
            </ProtectedRoute>
          } />
          
          <Route path="/courses/:courseId/materials/:materialId" element={
            <ProtectedRoute>
              <ViewMaterial />
            </ProtectedRoute>
          } />
          
          <Route path="/admin" element={
            <ProtectedRoute requireAdmin={true}>
              <AdminDashboard />
            </ProtectedRoute>
          } />
          
          <Route path="/admin/courses" element={
            <ProtectedRoute requireAdmin={true}>
              <AdminCourses />
            </ProtectedRoute>
          } />
          
          <Route path="/admin/materials" element={
            <ProtectedRoute requireAdmin={true}>
              <AdminMaterials />
            </ProtectedRoute>
          } />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
