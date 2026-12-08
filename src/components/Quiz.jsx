import { useState } from 'react'
import { quiz } from '../data'
export default function Quiz() {
  const [i, setI] = useState(0)
  const [score, setScore] = useState(0)
  const [pick, setPick] = useState(null)
  const done = i >= quiz.length
  const restart = () => { setI(0); setScore(0); setPick(null) }
  if (done) return (<div className="card quiz"><h3>Your score: {score} / {quiz.length}</h3><p>{score === quiz.length ? 'Perfect run.' : score >= 3 ? 'Solid. Revisit the sections you missed.' : 'Worth another read through the sections above.'}</p><button className="btn primary" onClick={restart}>Try again</button></div>)
  const [q, opts, ans] = quiz[i]
  const choose = n => { if (pick !== null) return; setPick(n); if (n === ans) setScore(score + 1) }
  return (
    <div className="card quiz">
      <p className="eyebrow">Question {i + 1} of {quiz.length}</p><h3>{q}</h3>
      <div className="opts">{opts.map((o, n) => (
        <button key={o} onClick={() => choose(n)} className={pick === null ? '' : n === ans ? 'right' : n === pick ? 'wrong' : ''}>{o}</button>))}</div>
      {pick !== null && <button className="btn primary" onClick={() => { setI(i + 1); setPick(null) }}>{i === quiz.length - 1 ? 'See score' : 'Next'}</button>}
    </div>
  )
}
