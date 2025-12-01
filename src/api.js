import axios from "axios";

// Базовый URL твоего сервера (пока можно оставить локальный)
const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

// Создаём экземпляр axios
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// ✅ Перехватчик запроса — добавляем токен авторизации, если он есть
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ✅ Пример стандартных путей API
export const AuthAPI = {
  login: (data) => api.post("/auth/login", data),
  register: (data) => api.post("/auth/register", data),
  me: () => api.get("/auth/me"),
};

export const SpecialistsAPI = {
  getAll: () => api.get("/specialists"),
  getById: (id) => api.get(`/specialists/${id}`),
};

export const AppointmentsAPI = {
  create: (data) => api.post("/appointments", data),
  getUserAppointments: (userId) => api.get(`/appointments/user/${userId}`),
};

// Экспорт по умолчанию (чтобы можно было писать просто api.post)
export default api;
