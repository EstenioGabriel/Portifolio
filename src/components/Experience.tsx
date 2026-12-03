import { motion } from 'framer-motion'
import { featuredExperience } from '../data/profile'
import { fadeUp, stagger, viewport } from '../lib/motion'
import PhotoCarousel from './PhotoCarousel'
import SectionHeader from './SectionHeader'

export default function Experience() {
  const project = featuredExperience

  return (
    <section id="experiencia" className="section section-alt">
      <div className="container">
        <SectionHeader
          eyebrow="Trajetória"
          title="Experiência"
          subtitle="O projeto que mais me marcou durante a graduação"
        />

        <motion.article
          className="card featured"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <motion.div className="featured-aside" variants={fadeUp}>
            <p className="featured-eyebrow">{project.eyebrow}</p>
            <h3 className="featured-title">{project.title}</h3>
            <p className="featured-role">{project.role}</p>
            <p className="featured-team">{project.team}</p>
            <p className="featured-period">{project.period}</p>

            <div className="featured-stats">
              {project.stats.map((stat) => (
                <div key={stat.label} className="featured-stat">
                  <span className="stat-value">{stat.value}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              ))}
            </div>

            <ul className="tags">
              {project.tags.map((tag) => (
                <li key={tag} className="tag">
                  {tag}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div className="featured-main" variants={fadeUp}>
            <p className="featured-text">{project.description}</p>

            <h4 className="featured-heading">Minha atuação</h4>
            <ul className="featured-list">
              {project.responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="featured-result">
              <h4 className="featured-heading">Resultado</h4>
              <p>{project.result}</p>
            </div>
          </motion.div>

          <motion.div className="featured-photos" variants={fadeUp}>
            <PhotoCarousel photos={project.photos} label="Fotos do hackathon" title="Fotos" />
          </motion.div>
        </motion.article>
      </div>
    </section>
  )
}
