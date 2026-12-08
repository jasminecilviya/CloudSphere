import { useState } from 'react'
import { models, layers } from '../data'
export default function ServiceModels() {
  const [key, setKey] = useState('IaaS')
  const m = models[key]
  return (
    <>
      <div className="grid" style={{ '--cols': 3 }}>
        {Object.entries(models).map(([k, v]) => (
          <article key={k} className={'card model ' + k.toLowerCase()}>
            <h3>{k} <span>{v.name}</span></h3><p>{v.blurb}</p>
            <ul>{v.points.map(p => <li key={p}>{p}</li>)}</ul>
            <p className="ex"><b>Examples:</b> {v.examples}</p>
          </article>))}
      </div>
      <div className="compare">
        <div className="tabs" role="tablist">
          {Object.keys(models).map(k => <button key={k} role="tab" aria-selected={k === key} className={k === key ? 'on' : ''} onClick={() => setKey(k)}>{k}</button>)}
        </div>
        <p className="legend"><i className="you" /> Managed by you <i className="prov" /> Managed by provider</p>
        <ol className="layers">
          {layers.map((l, i) => <li key={l} className={i < m.you ? 'you' : 'prov'}>{l}<span>{i < m.you ? 'You' : 'Provider'}</span></li>)}
        </ol>
      </div>
    </>
  )
}
