import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";
import api, { saveTokens } from "@/api/axios";

export function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e?: React.FormEvent) => {
    if (e) {
      e.preventDefault();
    }
    try {
      const response = await api.post("/auth/login", {
        email,
        password,
      });
      const token = response.data.token;
      // Salva accessToken e refreshToken no localStorage
      saveTokens({ accessToken: response.data.accessToken, refreshToken: response.data.refreshToken });
      navigate("/home");
    } catch (error) {
      alert("Login inválido");
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      {/* Bloco do formulário */}
      <div className="w-full md:w-1/2 flex flex-col min-h-screen justify-center items-center bg-white p-6 md:p-10">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 text-gray-800 text-center">Portal</h1>
        <p className="mb-6 text-gray-600 text-center">Olá, seja bem-vindo!</p>
        <form onSubmit={handleLogin} className="w-full max-w-xs space-y-4">
          <Input
            type="text"
            placeholder="Email ou CPF"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="username"
          />
          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Senha de acesso"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <span
              className="absolute right-3 top-2.5 text-gray-400 cursor-pointer"
              onClick={() => setShowPassword(!showPassword)}
            >
              👁️
            </span>
          </div>
          <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white">
            Login
          </Button>
          <p className="text-xs text-center text-blue-600 hover:underline cursor-pointer">Esqueci minha senha</p>
        </form>
      </div>
      {/* Bloco visual/arte */}
      <div className="hidden md:flex w-1/2 bg-gradient-to-br from-[#2D3CDB] to-[#29BDE0] relative justify-center items-center">
        <div className="bg-white/10 backdrop-blur-xl rounded-xl w-60 h-96 border border-white/30"></div>
        <div className="absolute w-64 h-64 rounded-full bg-[#29BDE0]/60 -top-10 -left-10 blur-3xl"></div>
        <div className="absolute w-48 h-48 rounded-full bg-[#C0FF62]/60 bottom-10 right-10 blur-3xl"></div>
      </div>
    </div>
  );
} 