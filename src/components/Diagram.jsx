import { ChevronRight } from 'lucide-react'
export default function Diagram({ steps }) {
  return (
    <ol className="flow">
      {steps.map((s, i) => (<li key={s}><span>{s}</span>{i < steps.length - 1 && <ChevronRight aria-hidden className="arrow" />}</li>))}
    </ol>
  )
}
