import { Suspense } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { LoginPage } from "@/pages/login/LoginPage";
import { HomePage } from "@/pages/home/HomePage";
import { ProtectedRoute } from "@/routes/ProtectedRoute";
import { Layout } from "@/components/layout/Layout";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { setNavigateCallback } from "@/api/axios";

function AppRouterContent() {
  const navigate = useNavigate();
  useEffect(() => {
    setNavigateCallback(navigate);
  }, [navigate]);
  return (
    <Suspense fallback={<div className="p-10">Carregando aplicação...</div>}>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Layout>
                <HomePage />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route path="/" element={<Navigate to="/home" />} />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Suspense>
  );
}

export default function AppRouter() {
  return (
    <Router>
      <AppRouterContent />
    </Router>
  );
}
