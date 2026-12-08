import { useState } from 'react'
import { Cloud, Menu, X } from 'lucide-react'
import { navLinks } from '../data'
export default function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <a href="#home" className="brand"><Cloud size={22} aria-hidden /> CloudSphere</a>
        <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        <nav className={open ? 'links open' : 'links'} aria-label="Main">
          {navLinks.map(([id, label]) => (<a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>))}
        </nav>
      </div>
    </header>
  )
}
