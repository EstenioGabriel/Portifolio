import { profile } from '../data/profile'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <p>
        © {year} {profile.name}. Todos os direitos reservados.
      </p>
    </footer>
  )
}
