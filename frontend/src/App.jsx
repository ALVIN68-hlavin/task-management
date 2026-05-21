import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import employeeDashboard from "./pages/employee/Dashboard";
import managerDashboard from "./pages/manager/Dashboard";
import adminDashboard from "./pages/admin/Dashboard"; 


function App() {
  return (
    <AuthProvider>
        <Router>
          <div className="d-flex flex-column min-vh-100">
            <Routes>

              {/* ✅ PUBLIC ROUTES */}
              <Route path="/" element={<Home />} />

              {/* ✅ PROTECTED APP WRAPPER */}
              <Route element={<ProtectedRoute />}>
                <Route>

                  {/* ================= EMPLOYEE ================= */}
                  <Route
                    path="/employee/dashboard"
                    element={<ProtectedRoute requiredRole="employee"><employeeDashboard /></ProtectedRoute>}
                  />
                
                  {/* ================= MANAGER ================= */}
                  <Route
                    path="/manager/dashboard"
                    element={<ProtectedRoute requiredRole="manager"><managerDashboard /></ProtectedRoute>}
                  />

                  {/* ================= ADMIN ================= */}
                  <Route
                    path="/admin/dashboard"
                    element={<ProtectedRoute requiredRole="admin"><adminDashboard /></ProtectedRoute>}
                  />

                </Route>
              </Route>

              {/* ✅ FALLBACK */}
              <Route path="*" element={<Navigate to="/" replace />} />

            </Routes>
          </div>
        </Router>
    </AuthProvider>
  );
}

export default App;