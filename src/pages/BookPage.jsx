import { books } from "../books"
import { useParams } from "react-router"
import { Link } from "react-router"

export default function BookPage() {
  const { id } = useParams();
  const book = books.find(b => b.id === Number(id));
  if (!book) return <h1>Книга не найдена</h1>;
  return (
    <section>
      <h1>Книга</h1>
      {book.title}
      {book.author}
      <Link to={'/books'}>Вернуться</Link>
    </section>
  )
}