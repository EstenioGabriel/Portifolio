import { motion } from 'framer-motion'
import { projects } from '../data/profile'
import { fadeUp, stagger, viewport } from '../lib/motion'
import { GitHubIcon } from './Icons'
import SectionHeader from './SectionHeader'

export default function Projects() {
  return (
    <section id="projetos" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Portfólio"
          title="Projetos"
          subtitle="Alguns trabalhos desenvolvidos durante a graduação"
        />

        <motion.div
          className="projects-grid"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {projects.map((project) => (
            <motion.article key={project.title} className="card project-card" variants={fadeUp}>
              <div
                className="project-image"
                role="img"
                aria-label={`Imagem do projeto ${project.title}`}
                style={{ backgroundImage: `url(${project.image})` }}
              />

              <div className="project-body">
                <h3 className="card-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <ul className="tags">
                  {project.tags.map((tag) => (
                    <li key={tag} className="tag">
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="project-links">
                  <a href={project.github} className="project-link" target="_blank" rel="noreferrer">
                    <GitHubIcon size={16} /> Código
                  </a>
                  {project.demo && (
                    <a href={project.demo} className="project-link" target="_blank" rel="noreferrer">
                      Demonstração
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
