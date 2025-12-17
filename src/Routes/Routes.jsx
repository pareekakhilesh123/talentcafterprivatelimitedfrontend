import { createBrowserRouter, Navigate } from "react-router-dom";

// ===== LAYOUTS =====
import Main from "../Layout/Main";
import AdminLayout from "../Layout/AdminLayout";

// ===== PUBLIC PAGES =====
import Home from "../Pages/Home";
import Home2 from "../Pages/Home2";
import Home3 from "../Pages/Home3";
import AboutPage from "../Pages/AboutPage";
import ServicePage from "../Pages/ServicePage";
import ServiceDetailsPage from "../Pages/ServiceDetailsPage";
import TeamPage from "../Pages/TeamPage";
import TeamDetailsPage from "../Pages/TeamDetailsPage";
import PricingPage from "../Pages/PricingPage";
import FaqPage from "../Pages/FaqPage";
import ContactPage from "../Pages/ContactPage";
import ProjectPage from "../Pages/ProjectPage";
import ProjectDetailsPage from "../Pages/ProjectDetailsPage";
import BlogPage from "../Pages/BlogPage";
import BlogSidebarPage from "../Pages/BlogSidebarPage";
import BlogDetailsPage from "../Pages/BlogDetailsPage";

// ===== ADMIN PAGES =====
import AdminLogin from "../Pages/admin/Login";
import AdminDashboard from "../Pages/admin/Dashboard";
import AdminBlogs from "../Pages/admin/Blogs";
import AdminServices from "../Pages/admin/Services";
import AddBlog from "../Pages/admin/AddBlog";
import EditBlog from "../Pages/admin/EditBlog";
import Contacts from "../Pages/admin/Contacts";
import AddService from "../Pages/admin/AddService";
import EditService from "../Pages/admin/EditService";
import Career from "../Pages/Career";
import CareerDetails from "../Pages/CareerDetails";
import AddCareer from "../Pages/admin/AddCareer";
import Careers from "../Pages/admin/Careers";
import EditCareer from "../Pages/admin/EditCareer";
import Applications from "../Pages/admin/Applications";


// ===== ADMIN PROTECTED ROUTE =====
const AdminProtected = ({ children }) => {
  const token = localStorage.getItem("adminToken");
  return token ? children : <Navigate to="/admin/login" replace />;
};

// ===== ROUTER =====
export const router = createBrowserRouter([
  // 🌍 PUBLIC WEBSITE
  {
    path: "/",
    element: <Main />,
    children: [
      { index: true, element: <Home /> },
      { path: "home2", element: <Home2 /> },
      { path: "career", element: <Career /> },
      { path: "/career/:id", element: <CareerDetails /> },
    
      { path: "home3", element: <Home3 /> },
      { path: "about", element: <AboutPage /> },
      { path: "service", element: <ServicePage /> },
      {  path: "/service/:id", element: <ServiceDetailsPage /> },
      { path: "team", element: <TeamPage /> },
      { path: "team/team-details", element: <TeamDetailsPage /> },
      { path: "pricing", element: <PricingPage /> },
      { path: "faq", element: <FaqPage /> },
      { path: "contact", element: <ContactPage /> },
      { path: "project", element: <ProjectPage /> },
      { path: "project/project-details", element: <ProjectDetailsPage /> },
      { path: "blog", element: <BlogPage /> },
      { path: "blog-sidebar", element: <BlogSidebarPage /> },
      { path: "/blog/:slug", element: <BlogDetailsPage /> },
    ],
  },

  // 🔓 ADMIN LOGIN (PUBLIC)
  {
    path: "/admin/login",
    element: <AdminLogin />,
  },

  // 🔐 ADMIN PANEL (PROTECTED)
  {
    path: "/admin",
    element: (
      <AdminProtected>
        <AdminLayout />
      </AdminProtected>
    ),
    children: [
      { index: true, element: <AdminDashboard /> },
      { path: "dashboard", element: <AdminDashboard /> },
      { path: "blogs", element: <AdminBlogs /> },
      { path: "services", element: <AdminServices /> },
      { path: "/admin/blogs/add", element: <AddBlog /> },
    
      { path: "blogs/edit/:id", element: <EditBlog />,},
      { path: "enquriy", element: <Contacts />,},
        { path: "/admin/services/add", element: <AddService /> },
      {
  path: "services/edit/:id",
  element: <EditService />,
},

{
  path: "careers",
  element: <Careers />,
},
{
  path: "careers/add",
  element: <AddCareer />,
},
{
  path: "careers/edit/:id",
  element: <EditCareer />,
},
{ path: "applications", element: <Applications /> },

    ],



  },

  // ❌ FALLBACK (optional)
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);
