"use client"

import { useState, useEffect } from "react"
import type React from "react"
import { bookService, type Book } from "../services/api"
import BookCard from "../components/BookCard"
import "../styles/BookList.css"

function BookList(): React.JSX.Element {
  const [books, setBooks] = useState<Book[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>("")

  useEffect(() => {
    fetchBooks()
  }, [])

  const fetchBooks = async (): Promise<void> => {
    try {
      setLoading(true)
      const response = await bookService.getBooks()
      setBooks(response.data)
    } catch (err) {
      setError("Error al cargar los libros")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleDownload = async (book: Book): Promise<void> => {
    try {
      const response = await bookService.downloadBook(book.id)
      const url = window.URL.createObjectURL(new Blob([response.data]))
      const link = document.createElement("a")
      link.href = url
      link.setAttribute("download", `${book.title}.pdf`)
      document.body.appendChild(link)
      link.click()
      link.parentNode?.removeChild(link)
    } catch (err) {
      console.error("Error al descargar:", err)
    }
  }

  return (
    <div className="book-list-page">
      <header className="header">
        <div className="header-content">
          <h1>Biblioteca Digital</h1>
        </div>
      </header>

      <div className="container">
        <div className="list-header">
          <h2>Libros Disponibles</h2>
          <p className="book-count">
            {books.length} libro{books.length !== 1 ? "s" : ""} disponible{books.length !== 1 ? "s" : ""}
          </p>
        </div>

        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
            <p>Cargando libros...</p>
          </div>
        ) : error ? (
          <div className="error">{error}</div>
        ) : books.length === 0 ? (
          <div className="card">
            <p className="no-books">No hay libros disponibles en este momento.</p>
          </div>
        ) : (
          <div className="books-grid">
            {books.map((book) => (
              <BookCard key={book.id} book={book} onDownload={handleDownload} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default BookList
