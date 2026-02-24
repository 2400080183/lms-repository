import React, { useState } from 'react'
import { BookOpen } from 'lucide-react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Navbar from './components/Navbar'
import DashboardLayout from './components/DashboardLayout'
import Home from './pages/Home'
import Courses from './pages/Courses'
import CoursePlayer from './pages/course/CoursePlayer'
import Login from './pages/auth/Login'
import ForgotPassword from './pages/auth/ForgotPassword'

// Import Dashboard Pages
import StudentDashboard from './pages/student/StudentDashboard'
import StudentAssignments from './pages/student/Assignments'
import MyCourses from './pages/student/MyCourses'
import InstructorDashboard from './pages/instructor/InstructorDashboard'
import CourseManagement from './pages/instructor/CourseManagement'
import Assignments from './pages/instructor/Assignments'
import ProgressTracking from './pages/instructor/ProgressTracking'
import ContentPublishing from './pages/instructor/ContentPublishing'
import CourseDetails from './pages/instructor/CourseDetails'
import AdminDashboard from './pages/admin/AdminDashboard'
import CreatorDashboard from './pages/creator/CreatorDashboard'
import QuizCreator from './pages/instructor/QuizCreator'

// Import Login/Register Pages
import StudentLogin from './pages/login/StudentLogin'
import InstructorLogin from './pages/login/InstructorLogin'
import AdminLogin from './pages/login/AdminLogin'
import CreatorLogin from './pages/login/CreatorLogin'
import Register from './pages/register/Register'
import Settings from './pages/settings/Settings'

const Footer = () => (
  <footer className="bg-bg-card border-t border-gray-200 mt-20 pt-16 pb-8 px-6">
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
        {/* Left: Branding */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-2 rounded-xl">
              <BookOpen size={24} className="text-white" />
            </div>
            <span className="font-bold text-2xl tracking-tight text-gray-900">NovaLMS</span>
          </div>
          <p className="text-gray-500 text-sm font-medium">
            Official College Portal & Learning Management System.
          </p>
          <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-2">
            © 2024 NovaLMS College Portal
          </div>
        </div>

        {/* Center: Links */}
        <div className="flex flex-col items-center">
          <h4 className="text-gray-900 font-bold mb-6 uppercase text-xs tracking-widest">Navigation</h4>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
            <Link to="/login" className="text-gray-500 hover:text-primary transition-colors no-underline font-medium text-sm">Login</Link>
            <Link to="/register" className="text-gray-500 hover:text-primary transition-colors no-underline font-medium text-sm">Register</Link>
            <Link to="/about" className="text-gray-500 hover:text-primary transition-colors no-underline font-medium text-sm">About Us</Link>
            <Link to="/contact" className="text-gray-500 hover:text-primary transition-colors no-underline font-medium text-sm">Contact Us</Link>
          </div>
        </div>

        {/* Right: Info */}
        <div className="flex flex-col md:items-end gap-2">
          <h4 className="text-gray-900 font-bold mb-4 uppercase text-xs tracking-widest">LMS Network</h4>
          <div className="bg-bg-secondary px-6 py-3 rounded-2xl border border-gray-200">
            <span className="text-gray-600 font-bold text-sm">
              Unified LMS for <span className="text-primary">KL | VIT | SRM</span>
            </span>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-100 pt-8 flex justify-center">
        <p className="text-gray-400 text-xs font-medium">
          Authorized Academic Access Only. All transactions are logged for security.
        </p>
      </div>
    </div>
  </footer>
);

function App() {
  const [userRole, setUserRole] = useState('student'); // 'student', 'instructor', 'admin', 'creator'

  return (
    <Router>
      <div className="min-h-screen bg-bg-card text-gray-900 relative">
        {/* Role Switcher Demo Overlay */}
        <div className="role-switcher">
          {['student', 'instructor', 'admin', 'creator'].map(role => (
            <button
              key={role}
              onClick={() => setUserRole(role)}
              className={`role-chip ${userRole === role ? 'active' : ''}`}
            >
              {role}
            </button>
          ))}
        </div>

        <Routes>
          {/* Public Routes */}
          <Route path="/" element={
            <>
              <Navbar />
              <main className="max-w-7xl mx-auto">
                <Home />
              </main>
              <Footer />
            </>
          } />

          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/login/student" element={<StudentLogin />} />
          <Route path="/login/instructor" element={<InstructorLogin />} />
          <Route path="/login/admin" element={<AdminLogin />} />
          <Route path="/login/creator" element={<CreatorLogin />} />
          <Route path="/register" element={<Register />} />

          {/* Student Routes */}
          <Route path="/student" element={
            <DashboardLayout userRole={userRole}>
              <StudentDashboard />
            </DashboardLayout>
          } />
          <Route path="/my-courses" element={
            <DashboardLayout userRole={userRole}>
              <MyCourses />
            </DashboardLayout>
          } />
          <Route path="/student/assignments" element={
            <DashboardLayout userRole={userRole}>
              <StudentAssignments />
            </DashboardLayout>
          } />
          <Route path="/dashboard" element={
            <DashboardLayout userRole={userRole}>
              <StudentDashboard />
            </DashboardLayout>
          } />

          {/* Instructor Routes */}
          <Route path="/instructor" element={
            <DashboardLayout userRole={userRole}>
              <InstructorDashboard />
            </DashboardLayout>
          }>
            <Route index element={<CourseManagement />} />
            <Route path="courses" element={<CourseManagement />} />
            <Route path="assignments" element={<Assignments />} />
            <Route path="progress" element={<ProgressTracking />} />
            <Route path="content" element={<ContentPublishing />} />
            <Route path="quiz-create" element={<QuizCreator />} />
          </Route>
          <Route path="/instructor/course/:courseId" element={
            <DashboardLayout userRole={userRole}>
              <CourseDetails />
            </DashboardLayout>
          } />

          {/* Admin Routes */}
          <Route path="/admin" element={
            <DashboardLayout userRole={userRole}>
              <AdminDashboard />
            </DashboardLayout>
          } />

          {/* Creator Routes */}
          <Route path="/creator" element={
            <DashboardLayout userRole={userRole}>
              <CreatorDashboard />
            </DashboardLayout>
          } />

          {/* Other Shared Routes */}
          <Route path="/courses" element={
            <DashboardLayout userRole={userRole}>
              <Courses />
            </DashboardLayout>
          } />

          <Route path="/course/:id" element={
            <DashboardLayout userRole={userRole}>
              <CoursePlayer />
            </DashboardLayout>
          } />

          <Route path="/settings" element={
            <DashboardLayout userRole={userRole}>
              <Settings />
            </DashboardLayout>
          } />

          {/* Universal Catch-all for generic internal pages */}
          <Route path="/:role/*" element={
            <DashboardLayout userRole={userRole}>
              <div className="p-12 text-center text-4xl font-bold">Module Coming Soon</div>
            </DashboardLayout>
          } />
        </Routes>
      </div>
    </Router>
  )
}



export default App
