export default function CardGrid({ items, cols = 3 }) {
  return (
    <div className="grid" style={{ '--cols': cols }}>
      {items.map(([t, d]) => (<article className="card" key={t}><h3>{t}</h3><p>{d}</p></article>))}
    </div>
  )
}
