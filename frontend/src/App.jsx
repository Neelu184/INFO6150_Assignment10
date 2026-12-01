import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import About from "./pages/About";
import Jobs from "./pages/Jobs";
import Contact from "./pages/Contact";
import Companies from "./pages/Companies";
import Login from "./pages/Login";
import Employees from "./pages/Employees";
import AddJob from "./pages/AddJob";

import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/login" element={<Login />} />

        {/* Employee-only pages */}
        <Route path="/" element={<ProtectedRoute allowedRole="employee"><Home /></ProtectedRoute>} />
        <Route path="/about" element={<ProtectedRoute allowedRole="employee"><About /></ProtectedRoute>} />
        <Route path="/jobs" element={<ProtectedRoute allowedRole="employee"><Jobs /></ProtectedRoute>} />
        <Route path="/companies" element={<ProtectedRoute allowedRole="employee"><Companies /></ProtectedRoute>} />
        <Route path="/contact" element={<ProtectedRoute allowedRole="employee"><Contact /></ProtectedRoute>} />

        {/* Admin-only pages */}
        <Route path="/employees" element={<ProtectedRoute allowedRole="admin"><Employees /></ProtectedRoute>} />
        <Route path="/add-job" element={<ProtectedRoute allowedRole="admin"><AddJob /></ProtectedRoute>} />

        {/* Anything unknown: send to "/", which redirects by login/role */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;