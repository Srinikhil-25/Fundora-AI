
import { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import App from "./App";
import StartupProfile from "./pages/StartupProfile";
import ChatPage from "./pages/ChatPage";
import FundingResults from "./FundingResults";
import FundingExplorer from "./FundingExplorer";
import AdminLogin from "./AdminLogin";
import AdminDashboard from "./AdminDashboard";

const API_URL = "http://localhost:5000";

// Protected administrator route
function ProtectedAdminRoute({ children }) {
  const [authorized, setAuthorized] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const verifySession = async () => {
      const token = sessionStorage.getItem("fundoraAdminToken");

      if (!token) {
        setChecking(false);
        return;
      }

      try {
        const response = await fetch(`${API_URL}/api/admin/me`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        if (!response.ok) {
          sessionStorage.removeItem("fundoraAdminToken");
          sessionStorage.removeItem("fundoraAdminEmail");
          return;
        }

        setAuthorized(true);

      } catch (error) {
        console.error("Admin session verification failed:", error);

      } finally {
        setChecking(false);
      }
    };

    verifySession();
  }, []);

  if (checking) {
    return (
      <div style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#090b20",
        color: "#ffffff"
      }}>
        Verifying administrator access...
      </div>
    );
  }

  if (!authorized) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}

// Application routes
export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<App />} />

      <Route
        path="/startup-profile"
        element={<StartupProfile />}
      />

      <Route
        path="/chat"
        element={<ChatPage />}
      />

      <Route
        path="/funding-results"
        element={<FundingResults />}
      />

      <Route
        path="/funding-explorer"
        element={<FundingExplorer />}
      />

      {/* Administrator Login */}
      <Route
        path="/admin/login"
        element={<AdminLogin />}
      />

      {/* Protected Admin Dashboard */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedAdminRoute>
            <AdminDashboard />
          </ProtectedAdminRoute>
        }
      />

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />
    </Routes>
  );
}
