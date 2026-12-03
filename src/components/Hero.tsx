import { motion } from 'framer-motion'
import { profile } from '../data/profile'
import { fadeUp, stagger } from '../lib/motion'

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="container hero-grid">
        <motion.div className="hero-content" variants={stagger} initial="hidden" animate="show">
          <motion.h1 className="hero-name" variants={fadeUp}>
            {profile.name}
          </motion.h1>
          <motion.h2 className="hero-title" variants={fadeUp}>
            {profile.title}
          </motion.h2>
          <motion.p className="hero-university" variants={fadeUp}>
            {profile.university}
          </motion.p>
          <motion.p className="hero-bio" variants={fadeUp}>
            {profile.bio}
          </motion.p>

          <motion.div className="hero-actions" variants={fadeUp}>
            <a href="#projetos" className="btn btn-primary">
              Ver projetos
            </a>
            <a href="#contato" className="btn btn-outline">
              Entrar em contato
            </a>
          </motion.div>
        </motion.div>

        <div className="hero-media">
          <motion.div
            className="hero-media-bg"
            aria-hidden="true"
            initial={{ opacity: 0, x: -24, y: -24 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
          />
          <motion.div
            className="hero-photo"
            role="img"
            aria-label="Foto de perfil"
            style={{ backgroundImage: `url(${profile.photo})` }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
        </div>
      </div>
    </section>
  )
}
