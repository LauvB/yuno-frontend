import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import MerchantView from "./pages/MerchantView";
import ProjectView from "./pages/ProjectView";

import Navbar from "./components/Navbar";
import { processedLogs, rawLogs } from "./mock/data";
// import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* Login */}
        <Route path="/login" element={<Login />} />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            // <ProtectedRoute>
            <Dashboard rawLogs={rawLogs} />
            // </ProtectedRoute>
          }
        />

        {/* Merchant → lista de proyectos */}
        <Route
          path="/merchant/:merchantName"
          element={
            // <ProtectedRoute>
            <MerchantView processed={processedLogs} />
            // </ProtectedRoute>
          }
        />

        {/* Project → reuniones por fase */}
        <Route
          path="/project/:projectName"
          element={
            // <ProtectedRoute>
            <ProjectView processedLogs={processedLogs} rawLogs={rawLogs} />
            // </ProtectedRoute>
          }
        />

        {/* Redirect por defecto */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
