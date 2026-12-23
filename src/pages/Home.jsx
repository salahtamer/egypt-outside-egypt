import { useState } from 'react'
import { Link } from 'react-router-dom'
import Viewer from '../components/Viewer'
import { items } from '../data'

export default function Home() {
  const [index, setIndex] = useState(0) // which object is on show
  const item = items[index]
  // % wraps around: after the last object comes the first
  const move = (step) => setIndex((index + step + items.length) % items.length)

  return (
    <section className="showcase">
      <h1>Egypt outside Egypt</h1>
      <p>Three objects, and how each one left home.</p>
      <Viewer path={item.model} image={item.image} name={item.name} zoom={false} />
      <div className="controls">
        <button onClick={() => move(-1)} aria-label="Previous object">←</button>
        <h2>{item.name}</h2>
        <button onClick={() => move(1)} aria-label="Next object">→</button>
      </div>
      <div className="journey" key={item.id}>
        <div><h3>Where it was found</h3><p>{item.found}</p></div>
        <div><h3>How it left</h3><p>{item.left}</p></div>
        <div><h3>Where it is now</h3><p>{item.location}</p></div>
      </div>
      <Link className="button" to={`/item/${item.id}`}>More about this object</Link>
    </section>
  )
}
