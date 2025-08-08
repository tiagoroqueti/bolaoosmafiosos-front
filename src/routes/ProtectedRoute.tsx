import React, { PropsWithChildren } from "react";
import { Navigate } from "react-router-dom";
import { clearTokens } from "@/api/axios";

// Função utilitária para decodificar JWT e checar expiração
function isTokenExpired(token: string | null): boolean {
  if (!token) return true;
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    if (!payload.exp) return true;
    // exp em segundos
    return Date.now() / 1000 > payload.exp;
  } catch (err) {
    console.error("Erro ao decodificar o token JWT:", err, token);
    return true;
  }
}

export function ProtectedRoute({ children }: PropsWithChildren) {
  const token = localStorage.getItem("accessToken");
  if (!token || isTokenExpired(token)) {
    clearTokens();
    return <Navigate to="/login" />;
  }
  return <>{children}</>;
} 