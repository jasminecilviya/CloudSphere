import { motion } from 'framer-motion'
import { Server, Database, Network, ShieldCheck } from 'lucide-react'
const floats = [[Server,'8%','12%'],[Database,'78%','8%'],[Network,'4%','68%'],[ShieldCheck,'82%','70%']]
export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="wrap hero-in">
        <div>
          <p className="eyebrow">Discover. Connect. Innovate. The Future Runs on Cloud.</p>
          <h1>Powering Tomorrow Through Cloud Innovation</h1>
          <p className="lead">Explore the technologies, infrastructure and intelligent services transforming how the world stores data, builds applications and connects digitally.</p>
          <div className="btns"><a className="btn primary" href="#fundamentals">Explore Cloud Computing</a><a className="btn" href="#models">Discover Cloud Services</a></div>
        </div>
        <div className="art" aria-hidden>
          <svg viewBox="0 0 400 320">
            <defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stopColor="#38bdf8"/><stop offset="1" stopColor="#8b5cf6"/></linearGradient></defs>
            <path d="M110 190a46 46 0 010-92 70 70 0 01132-14 52 52 0 018 106z" fill="url(#g)" opacity=".9"/>
            {[0,1,2].map(i => <rect key={i} x="130" y={215 + i * 28} width="140" height="20" rx="5" fill="#0f1f42" stroke="#38bdf8" strokeOpacity=".5"/>)}
            {[0,1,2].map(i => <circle key={i} cx="148" cy={225 + i * 28} r="3" fill="#22d3ee"/>)}
          </svg>
          {floats.map(([Icon, l, t], i) => (
            <motion.span key={i} className="float" style={{ left: l, top: t }} animate={{ y: [0, -8, 0] }} transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut' }}><Icon size={22} /></motion.span>
          ))}
        </div>
      </div>
    </section>
  )
}
