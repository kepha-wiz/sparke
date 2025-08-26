import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import UserLogin from './pages/user-login';
import InteractiveCodingLab from './pages/interactive-coding-lab';
import StudentDashboard from './pages/student-dashboard';
import UserRegistration from './pages/user-registration';
import CourseDetail from './pages/course-detail';
import CourseCatalog from './pages/course-catalog';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<CourseCatalog />} />
        <Route path="/user-login" element={<UserLogin />} />
        <Route path="/interactive-coding-lab" element={<InteractiveCodingLab />} />
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/user-registration" element={<UserRegistration />} />
        <Route path="/course-detail" element={<CourseDetail />} />
        <Route path="/course-catalog" element={<CourseCatalog />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
