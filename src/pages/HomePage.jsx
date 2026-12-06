import Catalog from '../Catalog'
import ClickDemo from '../ClickDemo'
import AddExample from '../AddExample'
import RemoveExample from '../RemoveExample'

export default function HomePage() {
  return (
    <main>
      <h1>Заголовок</h1>
      <p>Описание</p>
      <Catalog />
      <ClickDemo />
      <AddExample />
      <RemoveExample />
    </main>
  )
}