import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ProgressProvider } from './contexts/ProgressContext';
import MainLayout from './components/Layout/MainLayout';
import ChatBox from './components/Chat/ChatBox';
import './App.css';

// Landing & Auth
import Landing from './pages/Landing';
import StudentLogin from './pages/auth/StudentLogin';
import TeacherLogin from './pages/auth/TeacherLogin';
import AdminLogin from './pages/auth/AdminLogin';
import StudentRegister from './pages/auth/StudentRegister';
import TeacherRegister from './pages/auth/TeacherRegister';
import ForgotPassword from './pages/auth/ForgotPassword';
import VerifyCode from './pages/auth/VerifyCode';
import ResetPassword from './pages/auth/ResetPassword';

// Student Pages
import StudentDashboard from './pages/student/StudentDashboard';
import MyCourses from './pages/student/MyCourses';
import PlayGames from './pages/student/PlayGames';
import GameDetail from './pages/student/GameDetail';
import Missions from './pages/student/Missions';
import Leaderboard from './pages/student/Leaderboard';
import Progress from './pages/student/Progress';
import Profile from './pages/student/Profile';
import LessonViewer from './pages/student/LessonViewer';

// Teacher Pages
import TeacherDashboard from './pages/teacher/TeacherDashboard';
import ManageStudents from './pages/teacher/ManageStudents';
import UploadContent from './pages/teacher/UploadContent';
import CreateProjects from './pages/teacher/CreateProjects';
import Analytics from './pages/teacher/Analytics';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageSchools from './pages/admin/ManageSchools';
import ManageTeachers from './pages/admin/ManageTeachers';
import AdminManageStudents from './pages/admin/ManageStudents';
import ManageGames from './pages/admin/ManageGames';
import Settings from './pages/admin/Settings';
import Reports from './pages/admin/Reports';

// Protected Route Component
const ProtectedRoute = ({ children, allowedTypes }) => {
  const { user, userType } = useAuth();
  
  if (!user || !userType) {
    // Redirect to appropriate login based on route
    const path = window.location.pathname;
    if (path.startsWith('/admin')) {
      return <Navigate to="/login/admin" replace />;
    } else if (path.startsWith('/teacher')) {
      return <Navigate to="/login/teacher" replace />;
    }
    return <Navigate to="/login/student" replace />;
  }
  
  // Strict role validation
  if (allowedTypes && !allowedTypes.includes(userType)) {
    // Prevent role switching - redirect to their own dashboard
    return <Navigate to={`/${userType}/dashboard`} replace />;
  }
  
  // Additional security: Verify user role matches userType
  if (user.role && user.role !== userType) {
    console.error('Role mismatch detected');
    return <Navigate to="/" replace />;
  }
  
  return children;
};

function App() {
  return (
    <AuthProvider>
      <ProgressProvider>
        <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Landing />} />
          
          {/* Separate Login Routes */}
          <Route path="/login" element={<StudentLogin />} />
          <Route path="/login/student" element={<StudentLogin />} />
          <Route path="/login/teacher" element={<TeacherLogin />} />
          <Route path="/login/admin" element={<AdminLogin />} />
          
          {/* Registration Routes */}
          <Route path="/register" element={<StudentRegister />} />
          <Route path="/register/student" element={<StudentRegister />} />
          <Route path="/register/teacher" element={<StudentRegister />} />
          
          {/* Forgot Password Routes */}
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/verify-code" element={<VerifyCode />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* Student Routes */}
          <Route
            path="/student/*"
            element={
              <ProtectedRoute allowedTypes={['student']}>
                <MainLayout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<StudentDashboard />} />
            <Route path="courses" element={<MyCourses />} />
            <Route path="games" element={<PlayGames />} />
            <Route path="games/:gameId" element={<GameDetail />} />
            <Route path="missions" element={<Missions />} />
            <Route path="leaderboard" element={<Leaderboard />} />
            <Route path="progress" element={<Progress />} />
            <Route path="profile" element={<Profile />} />
            <Route path="lessons/:chapterId/:lessonId" element={<LessonViewer />} />
          </Route>

          {/* Teacher Routes */}
          <Route
            path="/teacher/*"
            element={
              <ProtectedRoute allowedTypes={['teacher']}>
                <MainLayout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<TeacherDashboard />} />
            <Route path="students" element={<ManageStudents />} />
            <Route path="upload" element={<UploadContent />} />
            <Route path="projects" element={<CreateProjects />} />
            <Route path="analytics" element={<Analytics />} />
          </Route>

          {/* Admin Routes */}
          <Route
            path="/admin/*"
            element={
              <ProtectedRoute allowedTypes={['admin']}>
                <MainLayout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="schools" element={<ManageSchools />} />
            <Route path="teachers" element={<ManageTeachers />} />
            <Route path="students" element={<AdminManageStudents />} />
            <Route path="games" element={<ManageGames />} />
            <Route path="settings" element={<Settings />} />
            <Route path="reports" element={<Reports />} />
          </Route>

          {/* Redirect unknown routes */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ChatBox />
      </Router>
      </ProgressProvider>
    </AuthProvider>
  );
}

export default App;
