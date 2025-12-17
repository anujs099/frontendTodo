import axios, { AxiosInstance } from "axios";
import { AuthResponse, TodoResponse, Todo, User } from "../types";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (data: {
    username: string;
    email: string;
    password: string;
    firstName?: string;
    lastName?: string;
  }) => api.post<AuthResponse>("/auth/register", data),

  login: (data: { username: string; password: string }) =>
    api.post<AuthResponse>("/auth/login", data),

  getMe: () => api.get<{ success: boolean; user: User }>("/auth/me"),
};

export const todoAPI = {
  getTodos: () => api.get<TodoResponse>("/todos"),
  createTodo: (data: { todo: string }) =>
    api.post<{ success: boolean; todo: Todo }>("/todos", data),
  updateTodo: (id: string, data: { todo?: string; completed?: boolean }) =>
    api.put<{ success: boolean; todo: Todo }>(`/todos/${id}`, data),
  deleteTodo: (id: string) =>
    api.delete<{ success: boolean; message: string }>(`/todos/${id}`),
};

export default api;
