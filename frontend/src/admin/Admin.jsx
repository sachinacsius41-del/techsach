
import { Routes, Route } from "react-router-dom";

import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AdminProjects from "./pages/AdminProjects";
import AdminProjectForm from "./pages/AdminProjectForm";
import AdminCategories from "./pages/AdminCategories";
import AdminBlogs from "./pages/AdminBlogs";
import AdminBlogForm from "./pages/AdminBlogForm";
import AdminSubmissions from "./pages/AdminSubmissions";
import AdminSubmissionDetails from "./pages/AdminSubmissionDetails";
import AdminSettings from "./pages/AdminSettings";
import AdminAnalytics from "./pages/AdminAnalytics";
import AdminNotFound from "./pages/AdminNotFound";

import AdminProtectedRoute from "./components/AdminProtectedRoute";
import AdminLayout from "./components/AdminLayout";

export default function Admin() {
  return (
    <Routes>
      {/* Admin Login */}
      <Route path="login" element={<AdminLogin />} />

      <Route element={<AdminProtectedRoute />}>
        <Route element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />

          {/* Analytics */}
          <Route path="analytics" element={<AdminAnalytics />} />

          {/* Projects */}
          <Route path="projects" element={<AdminProjects />} />
          <Route path="projects/new" element={<AdminProjectForm />} />
          <Route path="projects/:id/edit" element={<AdminProjectForm />} />

          {/* Categories */}
          <Route path="categories" element={<AdminCategories />} />

          {/* Blog Management */}
          <Route path="blogs" element={<AdminBlogs />} />
          <Route path="blogs/new" element={<AdminBlogForm />} />
          <Route path="blogs/:id/edit" element={<AdminBlogForm />} />

          {/* Submissions */}
          <Route path="submissions" element={<AdminSubmissions />} />
          <Route
            path="submissions/:id"
            element={<AdminSubmissionDetails />}
          />

          {/* Settings */}
          <Route path="settings" element={<AdminSettings />} />

          {/* Not Found */}
          <Route path="*" element={<AdminNotFound />} />
        </Route>
      </Route>
    </Routes>
  );
}
