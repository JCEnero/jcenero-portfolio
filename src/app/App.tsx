import { Routes, Route, useLocation } from "react-router";
import { ThemeProvider } from "../components/theme/ThemeProvider";
import { Toaster } from "../app/components/ui/sonner";
import Nav from "../components/layout/Nav";
import Footer from "../components/layout/Footer";
import Home from "../pages/Home";
import About from "../pages/About";
import Works from "../pages/Works";
import Blog from "../pages/Blog";
import BlogPostDetail from "../pages/BlogPostDetail";
import AdminLogin from "../admin/pages/AdminLogin";
import AdminDashboard from "../admin/pages/AdminDashboard";
import AdminProjects from "../admin/pages/AdminProjects";
import AdminBlog from "../admin/pages/AdminBlog";
import AdminCertifications from "../admin/pages/AdminCertifications";
import AdminSkills from "../admin/pages/AdminSkills";
import AdminExperience from "../admin/pages/AdminExperience";
import AdminCategories from "../admin/pages/AdminCategories";
import ProtectedRoute from "../admin/components/ProtectedRoute";

function AppContent() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <ThemeProvider>
      <div
        className="min-h-screen"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        {!isAdminRoute && <Nav />}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/works" element={<Works />} />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPostDetail />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/projects"
            element={
              <ProtectedRoute>
                <AdminProjects />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/blog"
            element={
              <ProtectedRoute>
                <AdminBlog />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/certifications"
            element={
              <ProtectedRoute>
                <AdminCertifications />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/skills"
            element={
              <ProtectedRoute>
                <AdminSkills />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/experience"
            element={
              <ProtectedRoute>
                <AdminExperience />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/categories"
            element={
              <ProtectedRoute>
                <AdminCategories />
              </ProtectedRoute>
            }
          />
        </Routes>
        {!isAdminRoute && <Footer />}
        <Toaster />
      </div>
    </ThemeProvider>
  );
}

export default function App() {
  return <AppContent />;
}
