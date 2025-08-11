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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 relative overflow-hidden">
      {/* Elementos decorativos de F1 */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 border-4 border-blue-500 rounded-full animate-pulse"></div>
        <div className="absolute top-20 right-20 w-24 h-24 border-4 border-indigo-500 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-20 w-28 h-28 border-4 border-green-500 rounded-full animate-pulse delay-2000"></div>
        <div className="absolute bottom-10 right-10 w-20 h-20 border-4 border-purple-500 rounded-full animate-pulse delay-500"></div>
      </div>

      {/* Linhas de pista */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-0 w-full h-1 bg-gray-800 transform -skew-y-2"></div>
        <div className="absolute top-2/4 left-0 w-full h-1 bg-gray-800 transform skew-y-2"></div>
        <div className="absolute top-3/4 left-0 w-full h-1 bg-gray-800 transform -skew-y-2"></div>
      </div>

      <div className="flex flex-col lg:flex-row min-h-screen relative z-10">
        {/* Seção do formulário */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-6 lg:p-12">
          <div className="w-full max-w-md">
            {/* Logo/Header */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-full mb-4 shadow-2xl">
                <span className="text-3xl font-bold text-white">🏎️</span>
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-2">
                <span className="text-blue-600">Bolão</span> os Mafiosos
              </h1>
              <p className="text-gray-600 text-lg">Faça seus palpites e acelere rumo à vitória!</p>
            </div>

            {/* Formulário */}
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-4">
                <div className="relative group">
                  <Input
                    type="text"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="username"
                    className="bg-white/80 border-gray-200 text-gray-800 placeholder-gray-500 h-14 text-lg backdrop-blur-sm focus:bg-white focus:border-blue-500 hover:bg-white transition-all duration-300 rounded-xl w-full shadow-lg"
                  />
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>

                <div className="relative group">
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Senha de acesso"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="bg-white/80 border-gray-200 text-gray-800 placeholder-gray-500 h-14 text-lg backdrop-blur-sm focus:bg-white focus:border-blue-500 hover:bg-white transition-all duration-300 rounded-xl w-full pr-12 shadow-lg"
                  />
                  <button
                    type="button"
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-800 transition-colors duration-200 z-10"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "🙈" : "👁️"}
                  </button>
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full h-14 bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white font-bold text-lg rounded-xl shadow-lg hover:shadow-blue-500/25 transform hover:scale-[1.02] transition-all duration-300 border-0"
              >
                <span className="mr-2">🏁</span>
                ACELERAR PARA O LOGIN
              </Button>

              <div className="text-center">
                <p className="text-blue-600 hover:text-blue-700 cursor-pointer text-sm font-medium transition-colors duration-200">
                  Esqueci minha senha
                </p>
              </div>
            </form>
          </div>
        </div>

        {/* Seção visual da F1 */}
        <div className="hidden lg:flex w-1/2 relative justify-center items-center">
          {/* Background com gradiente consistente */}
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-blue-700 to-indigo-900 opacity-90"></div>
          
          {/* Elementos decorativos */}
          <div className="relative z-10 text-center text-white">
            <div className="mb-8">
              <div className="text-8xl mb-4">🏎️</div>
              <h2 className="text-5xl font-bold mb-4">FÓRMULA 1</h2>
              <p className="text-xl text-blue-200 mb-8">Bolão os Mafiosos</p>
            </div>
            
            {/* Estatísticas fake */}
            <div className="grid grid-cols-2 gap-8 max-w-md mx-auto">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-lg">
                <div className="text-3xl font-bold text-blue-300">2025</div>
                <div className="text-sm text-gray-300">Temporada</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-lg">
                <div className="text-3xl font-bold text-green-300">24</div>
                <div className="text-sm text-gray-300">Corridas</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-lg">
                <div className="text-3xl font-bold text-purple-300">10</div>
                <div className="text-sm text-gray-300">Equipes</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-lg">
                <div className="text-3xl font-bold text-indigo-300">20</div>
                <div className="text-sm text-gray-300">Pilotos</div>
              </div>
            </div>
          </div>

          {/* Elementos flutuantes */}
          <div className="absolute top-20 left-20 w-4 h-4 bg-blue-400 rounded-full animate-bounce"></div>
          <div className="absolute top-40 right-32 w-3 h-3 bg-green-400 rounded-full animate-bounce delay-300"></div>
          <div className="absolute bottom-32 left-32 w-5 h-5 bg-purple-400 rounded-full animate-bounce delay-700"></div>
          <div className="absolute bottom-20 right-20 w-4 h-4 bg-indigo-400 rounded-full animate-bounce delay-1000"></div>

          {/* Linhas de velocidade */}
          <div className="absolute right-0 top-1/2 transform -translate-y-1/2">
            <div className="flex flex-col space-y-2">
              <div className="w-32 h-1 bg-gradient-to-l from-blue-400 to-transparent animate-pulse"></div>
              <div className="w-28 h-1 bg-gradient-to-l from-green-400 to-transparent animate-pulse delay-200"></div>
              <div className="w-24 h-1 bg-gradient-to-l from-purple-400 to-transparent animate-pulse delay-400"></div>
              <div className="w-20 h-1 bg-gradient-to-l from-indigo-400 to-transparent animate-pulse delay-600"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile: Seção visual simplificada */}
      <div className="lg:hidden absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-blue-600/20 to-transparent pointer-events-none">
        <div className="flex justify-center items-end h-full pb-4">
          <div className="flex space-x-4 text-2xl">
            <span className="animate-bounce">🏁</span>
            <span className="animate-bounce delay-200">🏎️</span>
            <span className="animate-bounce delay-400">🏆</span>
          </div>
        </div>
      </div>
    </div>
  );
} 