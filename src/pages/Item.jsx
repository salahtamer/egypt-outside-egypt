import { useParams, Link } from 'react-router-dom'
import Viewer from '../components/Viewer'
import { items } from '../data'
export default function Item() {
  const { id } = useParams() // the number in /item/2
  const item = items.find((i) => i.id === Number(id))
  if (!item) return <section><h1>Item not found</h1><Link to="/collection">Back to collection</Link></section>
  return (
    <section className="split">
      <Viewer path={item.model} image={item.image} name={item.name} />
      <div>
        <h1>{item.name}</h1>
        <dl>
          <dt>Date</dt><dd>{item.date}</dd>
          <dt>Material</dt><dd>{item.material}</dd>
          <dt>Today</dt><dd>{item.location}</dd>
        </dl>
        <p>{item.description}</p>
        {item.sources.map((url, n) => <p key={url}><a href={url}>Source {n + 1}</a></p>)}
        <p>Drag to rotate, scroll to zoom.</p>
      </div>
    </section>
  )
}
