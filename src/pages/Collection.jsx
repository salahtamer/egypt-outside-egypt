import { useState } from 'react'
import ItemCard from '../components/ItemCard'
import { items } from '../data'
export default function Collection() {
  const [search, setSearch] = useState('')
  const results = items.filter((item) =>
    `${item.name} ${item.material}`.toLowerCase().includes(search.toLowerCase()))
  return (
    <section>
      <h1>Collection</h1>
      <input type="search" aria-label="Search by name or material" placeholder="Search by name or material"
        value={search} onChange={(e) => setSearch(e.target.value)} />
      <div className="grid">{results.map((item) => <ItemCard key={item.id} item={item} />)}</div>
      {results.length === 0 && <p>No items match. Try “granite”.</p>}
    </section>
  )
}
