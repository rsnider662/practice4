import { NavLink } from "react-router"

export default function Header() {
  return (
    <nav>
      <NavLink to={'/'}>Главная</NavLink>
      {/* <NavLink to={'/books'}>Книги</NavLink> */}
    </nav>
  )
}