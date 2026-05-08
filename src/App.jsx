import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

/* ================= PUBLIC PAGES ================= */
import HomePage from "./pages/HomePage";
import Blogs from "./pages/Blogs";
import BlogDetails from "./pages/BlogDetails";

/* ================= ADMIN PAGES ================= */
import AdminRoute from "./components/admin/AdminRoute";
import GeneratePDF from "./pages/admin/GeneratePDF";

/* ================= COMPONENTS ================= */
import ProtectedRoute from "./components/ProtectedRoute";

const App = () => {
  return (
    <BrowserRouter>
      {/* Toast Notifications */}
      <Toaster position="top-right" reverseOrder={false} />

      <Routes>
        {/* ========== PUBLIC ROUTES ========== */}
        <Route path="/" element={<HomePage />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/blogs/:slug" element={<BlogDetails />} />
       

        {/* ========== PROTECTED ADMIN ROUTES ========== */}
        
     <Route
          path="/generate_pdf"
          element={
            <AdminRoute>
              <GeneratePDF />
            </AdminRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
