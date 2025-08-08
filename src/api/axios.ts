/// <reference types="vite/client" />
// @ts-ignore: Tipagem para import.meta.env em projetos Vite
import axios from "axios";

const isDevelopment = import.meta.env.MODE === "development";

const api = axios.create({
  baseURL: isDevelopment
    ? `http://${window.location.hostname}:8080/api`
    : "/api",
});

// Utiliza nomes padronizados para os tokens
const ACCESS_TOKEN_KEY = "accessToken";
const REFRESH_TOKEN_KEY = "refreshToken";

// BroadcastChannel para sincronização entre abas
const authChannel = new BroadcastChannel("auth");

authChannel.onmessage = (event) => {
  const { type, accessToken, refreshToken } = event.data || {};
  if (type === "UPDATE_TOKENS") {
    if (accessToken && refreshToken) {
      localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
      localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
    }
  } else if (type === "CLEAR_TOKENS") {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    navigateTo("/login");
  }
};

// Função utilitária para salvar tokens
export function saveTokens({ accessToken, refreshToken }: { accessToken: string, refreshToken: string }) {
  localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
  localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
  authChannel.postMessage({ type: "UPDATE_TOKENS", accessToken, refreshToken });
}

// Função utilitária para limpar tokens
export function clearTokens() {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
  authChannel.postMessage({ type: "CLEAR_TOKENS" });
}

// Função utilitária para navegação programática
let navigateCallback: ((path: string) => void) | null = null;
export function setNavigateCallback(fn: (path: string) => void) {
  navigateCallback = fn;
}
function navigateTo(path: string) {
  if (navigateCallback) {
    navigateCallback(path);
  } else {
    window.location.href = path; // fallback
  }
}

// Interceptor de requisição: adiciona Authorization em /api/*
api.interceptors.request.use((config) => {
  const isPublicRoute = config.url?.includes("/auth/login") || config.url?.includes("/auth/refresh");
  const accessToken = localStorage.getItem(ACCESS_TOKEN_KEY);

  if (!isPublicRoute && accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
    // console.log("🔐 Enviando accessToken no header:", accessToken);
  }
  return config;
});

// Interceptor de resposta: faz refresh automático do token se 401
let isRefreshing = false;
let failedQueue: any[] = [];

function processQueue(error: any, token: string | null = null) {
  failedQueue.forEach(prom => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
}

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    // Se não for 401 ou já tentou refresh, rejeita
    if (error.response?.status !== 401 || originalRequest._retry) {
      return Promise.reject(error);
    }
    originalRequest._retry = true;

    // Evita múltiplos refresh simultâneos
    if (isRefreshing) {
      return new Promise(function (resolve, reject) {
        failedQueue.push({ resolve, reject });
      })
        .then((token) => {
          originalRequest.headers["Authorization"] = `Bearer ${token}`;
          return api(originalRequest);
        })
        .catch((err) => Promise.reject(err));
    }

    isRefreshing = true;
    const refreshToken = localStorage.getItem(REFRESH_TOKEN_KEY);
    if (!refreshToken) {
      clearTokens();
      navigateTo("/login");
      return Promise.reject(error);
    }

    try {
      // Faz o refresh
      const res = await api.post("/auth/refresh", { refreshToken });
      const { accessToken, refreshToken: newRefreshToken } = res.data;
      saveTokens({ accessToken, refreshToken: newRefreshToken });
      processQueue(null, accessToken);
      // Refaz a requisição original com novo token
      originalRequest.headers["Authorization"] = `Bearer ${accessToken}`;
      return api(originalRequest);
    } catch (err: any) {
      processQueue(err, null);
      // Só limpa tokens e redireciona se o erro do refresh for 401 (não autorizado)
      if (err?.response?.status === 401) {
        clearTokens();
        navigateTo("/login");
      }
      return Promise.reject(err);
    } finally {
      isRefreshing = false;
    }
  }
);

export default api;
