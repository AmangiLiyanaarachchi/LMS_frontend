
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/common/Login';
import StudentDashboardHome from './pages/student/StudentDashboardHome'
import StudentCoursePage from './pages/student/StudentCoursePage'
import StudentSubmission from './pages/student/StudentSubmission';
import TeacherDashboardPage from './pages/teacher/TeacherDashboardPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage'
import TeacherCoursePage from './pages/teacher/TeacherCoursePage';
import TeacherCourseSectionAddPage from './pages/teacher/TeacherCourseSectionAddPage';
import TeacherCourseSectionEditPage from './pages/teacher/TeacherCourseSectionEditPage'
import AdminCoursesPage from './pages/admin/AdminCoursesPage'
import AdminCourseAddPage from './pages/admin/AdminCourseAddPage'
import AdminCourseEditPage from './pages/admin/AdminCourseEditPage'
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './context/PrivateRoutes';
import AdminAssignUsers from './pages/admin/AdminAssignUsersPage';
import TeacherViewSubmission from './pages/teacher/TeacherViewSubmissions';
import AdminbackupsPage from './pages/admin/AdminbackupsPage';
import StudentAllBlogsPage from './pages/student/HomeBlogPage'
import StudentBlogPage from './pages/student/ViewBlogPage'
import StudentAddBlog from './pages/student/StudentBlogAddPage'
import StudentBlogsPage from './pages/student/StudentBlogsPage'
import StudentBlogEditPage from './pages/student/StudentBlogEditPage'
import AdminBlogsPage from './pages/admin/AdminBlogsPage'
import AdminViewBlogPage from './pages/admin/AdminViewBlogPage';

function App() {
  return (
    <AuthProvider>
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />  

        {/* Student Routes */}
        <Route path="/student/dashboard" element={<PrivateRoute role="student"><StudentDashboardHome /></PrivateRoute>} /> 
        <Route path="/student/blogs" element={<PrivateRoute role="student"><StudentAllBlogsPage /></PrivateRoute>} />
        <Route path="/student/blogs/my/:userid" element={<PrivateRoute role="student"><StudentBlogsPage /></PrivateRoute>} />
        <Route path="/student/blog/:id" element={<PrivateRoute role="student"><StudentBlogPage /></PrivateRoute>} /> 
        <Route path="/student/blog/edit/:id" element={<PrivateRoute role="student"><StudentBlogEditPage /></PrivateRoute>} /> 
        <Route path="/student/blog/add" element={<PrivateRoute role="student"><StudentAddBlog /></PrivateRoute>} />   
        <Route path="/student/course/:id" element={<PrivateRoute role="student"><StudentCoursePage /></PrivateRoute>} /> 
        <Route path="/student/assignment/submission/:id" element={<PrivateRoute role="student"><StudentSubmission /></PrivateRoute>} /> 

        {/* Teacher Routes */}
        <Route path="/teacher/dashboard" element={<PrivateRoute role="instructor"><TeacherDashboardPage /></PrivateRoute>} /> 
        <Route path="/teacher/course/:id" element={<PrivateRoute role="instructor"><TeacherCoursePage /></PrivateRoute>} />
        <Route path="/teacher/course/section/add/:courseId" element={<PrivateRoute role="instructor"><TeacherCourseSectionAddPage /></PrivateRoute>} />
        <Route path="/teacher/course/section/edit" element={<PrivateRoute role="instructor"><TeacherCourseSectionEditPage /></PrivateRoute>} />
        <Route path="/teacher/course/section/assignment" element={<PrivateRoute role="instructor"><TeacherViewSubmission /></PrivateRoute>}  />
         {/*Admin Routes  */}
        <Route path="/admin/dashboard/settings" element={<PrivateRoute role="admin"><AdminDashboardPage /></PrivateRoute>} />
        <Route path="/admin/dashboard/courses" element={<PrivateRoute role="admin"><AdminCoursesPage /></PrivateRoute>} />
        <Route path="/admin/dashboard/blogs" element={<PrivateRoute role="admin"><AdminBlogsPage /></PrivateRoute>} />
        <Route path="/admin/dashboard/blog/:id" element={<PrivateRoute role="admin"><AdminViewBlogPage /></PrivateRoute>} />
        <Route path="/admin/dashboard/course/add" element={<PrivateRoute role="admin"><AdminCourseAddPage /></PrivateRoute>} />
        <Route path="/admin/dashboard/course/edit/:id" element={<PrivateRoute role="admin"><AdminCourseEditPage /></PrivateRoute>} />
        <Route path="/admin/dashboard/course/assign/users" element={<PrivateRoute role="admin"><AdminAssignUsers /></PrivateRoute>} />
        <Route path="/admin/dashboard/backups" element={<PrivateRoute role="admin"><AdminbackupsPage /></PrivateRoute>}/>
      </Routes>
    </Router>
    </AuthProvider>
      //   <Router>
      //   <Routes>
      //     <Route path="/" element={<Login />} />  
  
      //     {/* Student Routes */}
      //     <Route path="/student/dashboard" element={<StudentDashboardHome />} /> 
      //     <Route path="/student/course/:id" element={<StudentCoursePage />} /> 
      //     <Route path="/student/assignment/submission/:id" element={<StudentSubmission /> }/> 
  
      //     {/* Teacher Routes */}
      //     <Route path="/teacher/dashboard" element={<TeacherDashboardPage />} /> 
      //     <Route path="/teacher/course/:id" element={<TeacherCoursePage />} />
      //     <Route path="/teacher/course/section/add" element={<TeacherCourseSectionAddPage />} />
      //     <Route path="/teacher/course/section/edit/:id" element={<TeacherCourseSectionEditPage />} />
      //      {/*Admin Routes  */}
      //     <Route path="/admin/dashboard/settings" element={<AdminDashboardPage />} />
      //     <Route path="/admin/dashboard/courses" element={<AdminCoursesPage />} />
      //     <Route path="/admin/dashboard/course/add" element={<AdminCourseAddPage />} />
      //   </Routes>
      // </Router>
  );
}

export default App;
