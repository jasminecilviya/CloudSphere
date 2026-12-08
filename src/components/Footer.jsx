import { Cloud } from 'lucide-react'
import { navLinks } from '../data'
export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="wrap fgrid">
        <div><a href="#home" className="brand"><Cloud size={22} aria-hidden /> CloudSphere</a><p>A learning site about how cloud computing works, built as a Week 2 internship project.</p></div>
        <div><h4>Navigate</h4>{navLinks.slice(1, 6).map(([id, l]) => <a key={id} href={`#${id}`}>{l}</a>)}</div>
        <div><h4>Topics</h4><a href="#models">IaaS, PaaS, SaaS</a><a href="#security">Cloud security</a><a href="#trends">Serverless and edge</a><a href="#storage">Storage and databases</a></div>
        <div><h4>Contact</h4><a href="mailto:hello@example.com">hello@example.com</a><p>Replace this address in Footer.jsx.</p></div>
      </div>
      <p className="copy">&copy; {new Date().getFullYear()} CloudSphere. Educational project.</p>
    </footer>
  )
}
