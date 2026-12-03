import { motion } from 'framer-motion'
import { fadeUp, stagger, viewport, wipe } from '../lib/motion'

type SectionHeaderProps = {
  eyebrow: string
  title: string
  subtitle?: string
}

export default function SectionHeader({ eyebrow, title, subtitle }: SectionHeaderProps) {
  return (
    <motion.div
      className="section-header"
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
    >
      <motion.p className="eyebrow" variants={fadeUp}>
        {eyebrow}
      </motion.p>
      <motion.h2 className="section-title" variants={wipe}>
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p className="section-subtitle" variants={fadeUp}>
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  )
}
