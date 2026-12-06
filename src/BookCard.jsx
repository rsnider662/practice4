import { useState } from "react"

export default function BookCard({ book, onAdd }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <article>
      <h2>{book.title}</h2>
      <button onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? "Скрыть автора" : "Показать автора"}
      </button>
      {isOpen && <p>{book.author}</p>}
      {onAdd && (
        <button onClick={() => onAdd(book.id)}>В избранное</button>
      )}
    </article>
  )
}