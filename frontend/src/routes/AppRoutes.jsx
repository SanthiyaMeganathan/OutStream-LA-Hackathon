// src/routes/AppRoutes.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";

// Core pages
import Home from "../pages/Home.jsx";
import Upload from "../pages/Upload.jsx";
import Dashboard from "../pages/Dashboard.jsx";
import ContentDetails from "../pages/ContentDetails.jsx";
import Profile from "../pages/Profile.jsx";

// Optional pages
import Trending from "../pages/Trending.jsx";
import Marketplace from "../pages/Marketplace.jsx";
import Notifications from "../pages/Notifications.jsx";
import Tutorial from "../pages/Tutorial.jsx";
import Admin from "../pages/Admin.jsx";
import FAQ from "../pages/FAQ.jsx";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Core pages */}
      <Route path="/" element={<Home />} />
      <Route path="/upload" element={<Upload />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/content/:id" element={<ContentDetails />} />
      <Route path="/profile" element={<Profile />} />

      {/* Optional pages */}
      <Route path="/trending" element={<Trending />} />
      <Route path="/marketplace" element={<Marketplace />} />
      <Route path="/notifications" element={<Notifications />} />
      <Route path="/tutorial" element={<Tutorial />} />
      <Route path="/admin" element={<Admin />} />
      <Route path="/faq" element={<FAQ />} />
    </Routes>
  );
};

export default AppRoutes;
