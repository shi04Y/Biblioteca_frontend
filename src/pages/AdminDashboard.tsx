"use client"

import { useState, useEffect } from "react"
import type React from "react"
import { bookService, type Book } from "../services/api"
import BookForm from "../components/BookForm"
import BookTable from "../components/BookTable"
import "../styles/AdminDashboard.css"

interface AdminDashboardProps {
  onLogout: () => void
}

function AdminDashboard({ onLogout }: AdminDashboardProps): React.JSX.Element {
  const [books, setBooks] = useState<Book[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [editingBook, setEditingBook] = useState<Book | null>(null)
  const [showForm, setShowForm] = useState<boolean>(false)

  useEffect(() => {
    fetchBooks()
  }, [])

  const fetchBooks = async (): Promise<void> => {
    try {
      setLoading(true)
      const response = await bookService.getBooks()
      setBooks(response.data)
    } catch (err) {
      console.error("Error al cargar libros:", err)
    } finally {
      setLoading(false)
    }
  }

  const handleAddBook = (): void => {
    setEditingBook(null)
    setShowForm(true)
  }

  const handleEditBook = (book: Book): void => {
    setEditingBook(book)
    setShowForm(true)
  }

  const handleDeleteBook = async (id: number): Promise<void> => {
    if (window.confirm("¿Estás seguro de que deseas eliminar este libro?")) {
      try {
        await bookService.deleteBook(id)
        setBooks(books.filter((b) => b.id !== id))
      } catch (err) {
        console.error("Error al eliminar libro:", err)
      }
    }
  }

  const handleFormClose = (): void => {
    setShowForm(false)
    setEditingBook(null)
    fetchBooks()
  }

  return (
    <div className="admin-dashboard">
      <header className="header">
        <div className="header-content">
          <h1>Panel de Administración - Biblioteca</h1>
          <button className="logout-btn" onClick={onLogout}>
            Cerrar Sesión
          </button>
        </div>
      </header>

      <div className="container">
        <div className="dashboard-content">
          <div className="section-header">
            <h2>Gestión de Libros</h2>
            <button className="btn-primary" onClick={handleAddBook}>
              + Agregar Nuevo Libro
            </button>
          </div>

          {showForm && <BookForm book={editingBook} onClose={handleFormClose} />}

          {loading ? (
            <div className="loading">
              <div className="spinner"></div>
              <p>Cargando libros...</p>
            </div>
          ) : (
            <BookTable books={books} onEdit={handleEditBook} onDelete={handleDeleteBook} />
          )}
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
