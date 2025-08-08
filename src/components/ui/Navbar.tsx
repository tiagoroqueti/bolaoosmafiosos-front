import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { clearTokens } from "@/api/axios";
import api from "@/api/axios";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { path: "/home", label: "Home", icon: "🏠" },
  ];

  const isActivePath = (path: string) => {
    return location.pathname === path;
  };

  // Função de logout: faz logout no backend, limpa tokens e redireciona
  async function handleLogout() {
    const refreshToken = localStorage.getItem("refreshToken");
    try {
      if (refreshToken) {
        // Chama o endpoint de logout para revogar o refreshToken no backend
        await api.post("/auth/logout", { refreshToken });
      }
    } catch (e) {
      // Ignora erro para garantir que o usuário será deslogado mesmo se o backend falhar
    } finally {
      clearTokens();
      navigate("/login");
    }
  }

  return (
    <>
      {/* Header com botão do menu */}
      <header className="bg-white shadow-lg fixed top-0 left-0 right-0 z-20">
        <div className="h-16 px-4 flex items-center">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-gray-600 hover:text-gray-900 focus:outline-none p-2 rounded-lg hover:bg-gray-100"
            aria-label="Menu principal"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
          <div className="ml-4">
            <Link to="/home" className="text-xl font-bold text-blue-600 hover:underline focus:outline-none">
              Bolão Os Mafiosos
            </Link>
          </div>
        </div>
      </header>

      {/* Menu Lateral */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-30 ${
          isMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Cabeçalho do Menu */}
        <div className="h-16 px-4 flex items-center border-b border-gray-200">
          <span className="text-xl font-bold text-blue-600">Menu</span>
        </div>

        {/* Items do Menu */}
        <nav className="px-2 py-4">
          <div className="space-y-1">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                  isActivePath(item.path)
                    ? "bg-blue-100 text-blue-700"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="mr-3">{item.icon}</span>
                {item.label}
              </Link>
            ))}
            
            {/* Seção de funcionalidades futuras */}
            <div className="mt-6 px-4">
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                Em breve
              </h3>
              <div className="space-y-1">
                <div className="flex items-center px-4 py-3 rounded-lg text-base font-medium text-gray-400 cursor-not-allowed">
                  <span className="mr-3">🏆</span>
                  Bolões
                </div>
                <div className="flex items-center px-4 py-3 rounded-lg text-base font-medium text-gray-400 cursor-not-allowed">
                  <span className="mr-3">💰</span>
                  Apostas
                </div>
                <div className="flex items-center px-4 py-3 rounded-lg text-base font-medium text-gray-400 cursor-not-allowed">
                  <span className="mr-3">📊</span>
                  Rankings
                </div>
              </div>
            </div>
            
            {/* Botão de logout */}
            <button
              onClick={handleLogout}
              className="block w-full text-left px-4 py-3 rounded-lg text-base font-medium text-red-600 hover:bg-red-100 transition-colors mt-6"
            >
              Sair
            </button>
          </div>
        </nav>
      </div>

      {/* Overlay para fechar o menu */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-25 z-20"
          onClick={() => setIsMenuOpen(false)}
        ></div>
      )}

      {/* Espaçamento para o conteúdo não ficar embaixo do header */}
      <div className="h-16"></div>
    </>
  );
} 