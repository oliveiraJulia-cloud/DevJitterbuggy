import type { ReactNode } from 'react'
import { NavLink } from 'react-router-dom'
import styles from './Nav.module.css'

type Props = {
  compact?: boolean
  children?: ReactNode
}

const links = [
  { to: '/servicos', label: 'Serviços' },
  { to: '/projetos', label: 'Projetos' },
  { to: '/sobre-mim', label: 'Sobre mim' },
  { to: '/contato', label: 'Contato' },
]

function Nav({ compact = false, children }: Props) {
  return (
    <nav className={compact ? `${styles.nav} ${styles.compact}` : styles.nav}>
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          end
          className={({ isActive }) =>
            isActive ? `${styles.link} ${styles.active}` : styles.link
          }
        >
          {link.label}
        </NavLink>
      ))}
      {children}
    </nav>
  )
}

export default Nav