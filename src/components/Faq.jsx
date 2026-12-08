import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { faq } from '../data'
export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <div className="faq">
      {faq.map(([q, a], i) => (
        <div key={q} className="item">
          <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>{q}<ChevronDown size={18} className={open === i ? 'rot' : ''} /></button>
          {open === i && <p>{a}</p>}
        </div>))}
    </div>
  )
}
