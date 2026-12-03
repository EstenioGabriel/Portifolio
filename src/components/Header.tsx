import { profile } from '../data/profile'

const navItems = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Tecnologias', href: '#tecnologias' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Experiência', href: '#experiencia' },
  { label: 'Contato', href: '#contato' },
]

export default function Header() {
  return (
    <header className="header">
      <a href="#inicio" className="logo">
        {profile.name}
      </a>
      <nav className="nav">
        {navItems.map((item) => (
          <a key={item.href} href={item.href} className="nav-link">
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
