import { motion } from 'framer-motion'
import { useState } from 'react'
import { profile } from '../data/profile'
import { fadeUp, stagger, viewport } from '../lib/motion'
import { GitHubIcon, LinkedInIcon, MailIcon } from './Icons'
import SectionHeader from './SectionHeader'

const contacts = [
  {
    label: 'E-mail',
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: <MailIcon />,
  },
  {
    label: 'GitHub',
    value: 'EstenioGabriel',
    href: profile.links.github,
    icon: <GitHubIcon />,
  },
  {
    label: 'LinkedIn',
    value: 'esteniogabriel',
    href: profile.links.linkedin,
    icon: <LinkedInIcon />,
  },
]

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard indisponível neste navegador: o e-mail continua visível nos cartões.
    }
  }

  return (
    <section id="contato" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Contato"
          title="Fale comigo"
          subtitle="Sobre projetos, oportunidades ou tecnologia"
        />

        <motion.div
          className="contact-grid"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {contacts.map((contact) => (
            <motion.a
              key={contact.label}
              href={contact.href}
              className="card contact-card"
              target={contact.href.startsWith('mailto:') ? undefined : '_blank'}
              rel="noreferrer"
              variants={fadeUp}
            >
              <span className="contact-icon">{contact.icon}</span>
              <span className="contact-label">{contact.label}</span>
              <span className="contact-value">{contact.value}</span>
            </motion.a>
          ))}
        </motion.div>

        <div className="copy-row">
          <button type="button" className="btn btn-outline" onClick={copyEmail}>
            {copied ? 'E-mail copiado!' : 'Copiar e-mail'}
          </button>
        </div>
      </div>
    </section>
  )
}
