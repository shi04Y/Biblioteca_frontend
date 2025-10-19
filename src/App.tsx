"use client"

import { useState, useEffect } from "react"
import type { JSX } from "react"
import AdminLogin from "./pages/AdminLogin.tsx"
import AdminDashboard from "./pages/AdminDashboard.tsx"
import BookList from "./pages/BookList.tsx"
import "./App.css"

function App(): JSX.Element {
  const [isAdmin, setIsAdmin] = useState<boolean>(false)
  const [token, setToken] = useState<string | null>(localStorage.getItem("token"))

  useEffect(() => {
    if (token) {
      setIsAdmin(true)
    }
  }, [token])

  const handleLogin = (newToken: string): void => {
    localStorage.setItem("token", newToken)
    setToken(newToken)
    setIsAdmin(true)
  }

  const handleLogout = (): void => {
    localStorage.removeItem("token")
    setToken(null)
    setIsAdmin(false)
  }

  return (
    <div className="app">
      {isAdmin ? (
        <AdminDashboard onLogout={handleLogout} />
      ) : (
        <>
          <AdminLogin onLogin={handleLogin} />
          <BookList />
        </>
      )}
    </div>
  )
}

export default App

