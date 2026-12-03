import { motion, type Variants } from 'framer-motion'
import { about } from '../data/profile'
import { fadeUp, stagger, viewport } from '../lib/motion'
import SectionHeader from './SectionHeader'

const sweep: Variants = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 0.8, delay: 0.5, ease: 'easeOut' } },
}

function Paragraph({ text }: { text: string }) {
  const [before, after] = text.split(about.highlight)

  if (after === undefined) {
    return <p>{text}</p>
  }

  return (
    <p>
      {before}
      <span className="highlight">
        <motion.span className="highlight-bar" variants={sweep} />
        <span className="highlight-text">{about.highlight}</span>
      </span>
      {after}
    </p>
  )
}

export default function About() {
  return (
    <section id="sobre" className="section">
      <div className="container">
        <SectionHeader eyebrow="Sobre" title="Um pouco sobre mim" />

        <motion.div
          className="about-grid"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <motion.div className="about-text" variants={fadeUp}>
            {about.paragraphs.map((paragraph) => (
              <Paragraph key={paragraph} text={paragraph} />
            ))}
          </motion.div>

          <motion.div className="card education-card" variants={fadeUp}>
            <span className="card-eyebrow">Formação</span>
            <h3 className="card-title">{about.education.course}</h3>
            <p className="muted">{about.education.institution}</p>
            <span className="badge">
              <span className="status-dot" aria-hidden="true" />
              {about.education.status}
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
