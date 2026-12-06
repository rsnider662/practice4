import { books } from "./books"
import { Link, useParams } from "react-router"
import { useFavorites } from "./useFavorites";
import BookCard from "./BookCard";

// export default function BookPage() {
//   const { id } = useParams();
//   const book = books.find(b => b.id === Number(id));
//   if (!book) return <h1>Книга не найдена</h1>;
//   return (
//     <section>
//       <h1>Книга</h1>
//       {book.title}
//       {book.author}
//       <Link to={'/books'}>Вернуться</Link>
//     </section>
//   )
// }

export default function BookPage() {
  const {id} = useParams();
  const {favoriteIds, addFavorite} = useFavorites();
  const book = books.find(b => b.id === Number(id));
  if (!book) return <p>Книга не найдена</p>;
  return (
    <section>
      <BookCard book={book} isFavorite={favoriteIds.includes(book.id)} onAdd={addFavorite} />
      <Link to={'/'}>Все книги</Link>
    </section>
  );
}