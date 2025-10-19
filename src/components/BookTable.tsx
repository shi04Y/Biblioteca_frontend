"use client"

import type { Book } from "../services/api.ts"
import "../styles/BookTable.css"
import type React from "react" // Added import for React

interface BookTableProps {
  books: Book[]
  onEdit: (book: Book) => void
  onDelete: (id: number) => void
}

function BookTable({ books, onEdit, onDelete }: BookTableProps): React.JSX.Element {
  if (books.length === 0) {
    return (
      <div className="card">
        <p className="no-books">No hay libros registrados aún.</p>
      </div>
    )
  }

  return (
    <div className="table-container">
      <table className="books-table">
        <thead>
          <tr>
            <th>Título</th>
            <th>Autor</th>
            <th>Descripción</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <tr key={book.id}>
              <td>{book.title}</td>
              <td>{book.author}</td>
              <td>{book.description || "-"}</td>
              <td className="actions">
                <button className="btn-secondary" onClick={() => onEdit(book)}>
                  Editar
                </button>
                <button className="btn-danger" onClick={() => onDelete(book.id)}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default BookTable
