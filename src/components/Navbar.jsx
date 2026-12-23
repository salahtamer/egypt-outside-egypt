import { NavLink } from 'react-router-dom'
export default function Navbar() {
  return (
    <header className="navbar">
      <NavLink to="/" className="logo">
        <svg viewBox="0 0 32 28" width="32" height="28" aria-hidden="true"><path d="M16 2 31 26H1Z" fill="#c59a3d"/><path d="M16 2 31 26H16Z" fill="#8f6b24"/></svg>
        Egypt Outside Egypt
      </NavLink>
      <nav><NavLink to="/">Home</NavLink><NavLink to="/collection">Collection</NavLink><NavLink to="/about">About</NavLink></nav>
    </header>
  )
}
