import { items } from '../data'
export default function About() {
  return (
    <section>
      <h1>About and credits</h1>
      <p>How three ancient Egyptian objects left Egypt for the British Museum.</p>
      <h2>Team</h2>
      <p>Salah Tamer Salah Abdelgawad</p>
      <h2>3D models and sources</h2>
      <ul>
        {items.map((i) => (
          <li key={i.id}>
            <a href={i.credit.link}>{i.name}</a> by {i.credit.creator}, {i.credit.license}
            {i.sources.map((url, n) => <span key={url}>, <a href={url}>source {n + 1}</a></span>)}
          </li>
        ))}
      </ul>
      <p>The pictures of the objects were made from these same 3D models.</p>
    </section>
  )
}
