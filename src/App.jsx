import { Routes, Route } from 'react-router'
import HomePage from './pages/HomePage.jsx'
import BooksPage from './pages/BooksPage.jsx'
import BookPage from './pages/BookPage.jsx'
import Layout from './components/Layout.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path={'/'} element={<HomePage />} />
        <Route path={'/books'} element={<BooksPage />} />
        <Route path={'/books/:id'} element={<BookPage />} />
        <Route path={'*'} element={"Страница не найдена"} />
      </Route>
    </Routes>
  )
}