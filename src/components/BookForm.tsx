"use client"

import { useState, useEffect, type ChangeEvent, type FormEvent } from "react"
import { bookService, type Book } from "../services/api.ts"
import "../styles/BookForm.css"
import type { JSX } from "react/jsx-runtime"

interface BookFormProps {
  book?: Book | null
  onClose: () => void
}

interface FormData {
  title: string
  author: string
  description: string
}

function BookForm({ book, onClose }: BookFormProps): JSX.Element {
  const [formData, setFormData] = useState<FormData>({
    title: "",
    author: "",
    description: "",
  })
  const [pdfFile, setPdfFile] = useState<File | null>(null)
  const [coverFile, setCoverFile] = useState<File | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>("")
  const [success, setSuccess] = useState<string>("")

  useEffect(() => {
    if (book) {
      setFormData({
        title: book.title,
        author: book.author,
        description: book.description || "",
      })
    }
  }, [book])

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const { name, files } = e.target
    if (files) {
      if (name === "pdfFile") {
        setPdfFile(files[0])
      } else if (name === "coverFile") {
        setCoverFile(files[0])
      }
    }
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault()
    setError("")
    setSuccess("")
    setLoading(true)

    try {
      const formDataToSend = new FormData()
      formDataToSend.append("title", formData.title)
      formDataToSend.append("author", formData.author)
      formDataToSend.append("description", formData.description)

      if (book) {
        // Actualizar libro
        if (coverFile) {
          formDataToSend.append("cover_file", coverFile)
        }
        await bookService.updateBook(book.id, formDataToSend)
        setSuccess("Libro actualizado correctamente")
      } else {
        // Crear nuevo libro
        if (!pdfFile) {
          setError("Debes seleccionar un archivo PDF")
          setLoading(false)
          return
        }
        formDataToSend.append("pdf_file", pdfFile)
        if (coverFile) {
          formDataToSend.append("cover_file", coverFile)
        }
        await bookService.createBook(formDataToSend)
        setSuccess("Libro creado correctamente")
      }

      setTimeout(() => {
        onClose()
      }, 1500)
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "Error desconocido"
      setError("Error al guardar el libro: " + errorMessage)
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="form-overlay">
      <div className="form-modal">
        <div className="form-header">
          <h3>{book ? "Editar Libro" : "Agregar Nuevo Libro"}</h3>
          <button className="close-btn" onClick={onClose}>
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Título *</label>
            <input
              id="title"
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="Ingresa el título del libro"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="author">Autor *</label>
            <input
              id="author"
              type="text"
              name="author"
              value={formData.author}
              onChange={handleInputChange}
              placeholder="Ingresa el nombre del autor"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Descripción</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Ingresa una descripción del libro"
            ></textarea>
          </div>

          {!book && (
            <div className="form-group">
              <label htmlFor="pdfFile">Archivo PDF *</label>
              <input id="pdfFile" type="file" name="pdfFile" onChange={handleFileChange} accept=".pdf" required />
            </div>
          )}

          <div className="form-group">
            <label htmlFor="coverFile">Portada (Imagen)</label>
            <input id="coverFile" type="file" name="coverFile" onChange={handleFileChange} accept="image/*" />
          </div>

          {error && <div className="error">{error}</div>}
          {success && <div className="success">{success}</div>}

          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? "Guardando..." : "Guardar Libro"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default BookForm
