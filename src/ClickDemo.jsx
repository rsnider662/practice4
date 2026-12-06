import { useState } from "react";
import { books } from "./books";
import BookCard from "./BookCard";

export default function ClickDemo() {
  const [lastId, setLastId] = useState(null);
  return <>
    <BookCard book={books[1]} onAdd={setLastId} />
    <p>Выбран номер: {lastId ?? "нет"}</p>
  </>;
}