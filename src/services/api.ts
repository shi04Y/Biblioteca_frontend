import axios, { type AxiosInstance } from "axios"

const API_BASE_URL = "http://localhost:8000/api"

export interface Book {
  id: number
  title: string
  author: string
  description?: string
  cover_path?: string
  pdf_path: string
}

export interface LoginResponse {
  access_token: string
  token_type: string
}

export interface AuthCredentials {
  username: string
  password: string
}

const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
})

// Interceptor para agregar token a las solicitudes
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token")
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Autenticación
export const authService = {
  login: (username: string, password: string) => api.post<LoginResponse>("/auth/login", { username, password }),
}

// Libros
export const bookService = {
  getBooks: () => api.get<Book[]>("/books"),
  getBook: (id: number) => api.get<Book>(`/books/${id}`),
  downloadBook: (id: number) => api.get(`/books/${id}/download`, { responseType: "blob" }),
  createBook: (formData: FormData) =>
    api.post("/books", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  updateBook: (id: number, formData: FormData) =>
    api.put(`/books/${id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  deleteBook: (id: number) => api.delete(`/books/${id}`),
}

export default api
