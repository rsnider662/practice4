// import { useState } from "react"
import { Link } from "react-router"

// export default function BookCard({ book, onAdd }) {
//   const [isOpen, setIsOpen] = useState(false);
//   return (
//     <article>
//       <h2>{book.title}</h2>
//       <button onClick={() => setIsOpen(!isOpen)}>
//         {isOpen ? "Скрыть автора" : "Показать автора"}
//       </button>
//       {isOpen && <p>{book.author}</p>}
//       {onAdd && (
//         <button onClick={() => onAdd(book.id)}>В избранное</button>
//       )}
//     </article>
//   )
// }

export default function BookCard({book, isFavorite, onAdd}) {
  return (
    <article>
      <h2><Link to={`/books/${book.id}`}>
        {book.title}
      </Link></h2>
      <p>{book.author}</p>
      <button disabled={isFavorite} onClick={() => onAdd(book.id)}>
        {isFavorite ? "В избранном" : "В избранное"}
      </button>
    </article>
  )
}