import React, { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { AuthContext } from "./AuthContext";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();

  // loading bo'lsa spinner yoki null ko'rsatishingiz mumkin
  if (loading) return null;

  if (!user) {
    // Agar autentifikatsiya qilinmagan bo'lsa, /auth ga yo'naltiramiz
    // va qaytish uchun current location ni state.da yuboramiz
    return <Navigate to="/auth" state={{ from: location }} replace />;
  }

  return children;
}