import { Link } from 'react-router'
import { books } from '../books'

export default function BooksPage() {
  return (
    <section>
      <h1>Книги</h1>
      <ul>
        {books.map(b =>
          <li key={b.id}>
            <Link to={`/books/${b.id}`}>{b.title}{b.author}</Link>
          </li>
        )}
      </ul>
      <Link to={'/'}>Вернуться</Link>
    </section>
  )
}