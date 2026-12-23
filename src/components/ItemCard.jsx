import { Link } from 'react-router-dom'
export default function ItemCard({ item }) {
  return (
    <Link to={`/item/${item.id}`} className="card">
      <h2>{item.name}</h2>
      <p>{item.date}</p>
      <p>{item.material}</p>
    </Link>
  )
}
