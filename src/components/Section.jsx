import { motion } from 'framer-motion'
export default function Section({ id, eyebrow, title, intro, children }) {
  return (
    <section id={id} className="section">
      <motion.div className="wrap" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.45 }}>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
        {intro && <p className="lead">{intro}</p>}
        {children}
      </motion.div>
    </section>
  )
}
