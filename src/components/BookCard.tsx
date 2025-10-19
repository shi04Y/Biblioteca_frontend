"use client"

import type { Book } from "../services/api.ts"
import type React from "react"
import "../styles/BookCard.css"

interface BookCardProps {
  book: Book
  onDownload: (book: Book) => void
}

function BookCard({ book, onDownload }: BookCardProps): React.JSX.Element {
  return (
    <div className="book-card">
      <div className="book-cover">
        {book.cover_path ? (
          <img
            src={`http://localhost:8000${book.cover_path}`}
            alt={book.title}
            onError={(e) => {
              const target = e.target as HTMLImageElement
              target.src = "/placeholder-cover.png"
            }}
          />
        ) : (
          <div className="placeholder-cover">
            <span>Sin portada</span>
          </div>
        )}
      </div>
      <div className="book-info">
        <h3>{book.title}</h3>
        <p className="author">{book.author}</p>
        <p className="description">{book.description || "Sin descripción"}</p>
        <button className="btn-primary download-btn" onClick={() => onDownload(book)}>
          Descargar PDF
        </button>
      </div>
    </div>
  )
}

export default BookCard
