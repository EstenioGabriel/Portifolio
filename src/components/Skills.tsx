import { motion } from 'framer-motion'
import { useState } from 'react'
import { skillDetails, skillGroups } from '../data/profile'
import { fadeUp, stagger, viewport } from '../lib/motion'
import SectionHeader from './SectionHeader'

export default function Skills() {
  const [activeSkill, setActiveSkill] = useState<string | null>(null)
  const detail = activeSkill ? skillDetails[activeSkill] : undefined

  return (
    <section id="tecnologias" className="section section-alt">
      <div className="container">
        <SectionHeader
          eyebrow="Habilidades"
          title="Tecnologias"
          subtitle="Conhecimentos básicos que venho desenvolvendo na graduação. Clique em uma tecnologia para ver onde usei."
        />

        <motion.div
          className="skills-grid"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {skillGroups.map((group) => (
            <motion.div key={group.title} className="card" variants={fadeUp}>
              <h3 className="card-title">{group.title}</h3>
              <motion.ul className="tags" variants={stagger}>
                {group.items.map((item) => {
                  const isActive = activeSkill === item.name

                  return (
                    <motion.li key={item.name} variants={fadeUp}>
                      <button
                        type="button"
                        className={isActive ? 'tag skill-tag skill-button is-active' : 'tag skill-tag skill-button'}
                        aria-pressed={isActive}
                        onClick={() => setActiveSkill(isActive ? null : item.name)}
                      >
                        {item.icons.map((icon) => (
                          <img key={icon} src={icon} alt="" width={20} height={20} className="skill-icon" />
                        ))}
                        {item.name}
                      </button>
                    </motion.li>
                  )
                })}
              </motion.ul>
            </motion.div>
          ))}
        </motion.div>

        {activeSkill && detail && (
          <motion.div
            key={activeSkill}
            className="card skill-detail"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="card-title">{activeSkill}</h3>
            <p className="muted">{detail.description}</p>
            <h4 className="featured-heading">Onde usei</h4>
            <ul className="tags">
              {detail.usedIn.map((place) => (
                <li key={place} className="tag">
                  {place}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </div>
    </section>
  )
}
