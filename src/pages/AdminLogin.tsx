"use client"

import { useState, type ChangeEvent, type FormEvent } from "react"
import { authService } from "../services/api"
import "../styles/AdminLogin.css"
import type { JSX } from "react"

interface AdminLoginProps {
  onLogin: (token: string) => void
}

function AdminLogin({ onLogin }: AdminLoginProps): JSX.Element {
  const [username, setUsername] = useState<string>("")
  const [password, setPassword] = useState<string>("")
  const [error, setError] = useState<string>("")
  const [loading, setLoading] = useState<boolean>(false)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      const response = await authService.login(username, password)
      localStorage.setItem("token", response.data.access_token)
      onLogin(response.data.access_token)
    } catch (err) {
      setError("Usuario o contraseña incorrectos")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Acceso de Administrador</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">Usuario</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setUsername(e.target.value)}
              placeholder="Ingresa tu usuario"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Contraseña</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
              placeholder="Ingresa tu contraseña"
              required
            />
          </div>

          {error && <div className="error">{error}</div>}

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? "Iniciando sesión..." : "Iniciar Sesión"}
          </button>
        </form>
        <p className="hint">Credenciales por defecto: admin / admin123</p>
      </div>
    </div>
  )
}

export default AdminLogin
