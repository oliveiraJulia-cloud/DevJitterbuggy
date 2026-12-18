import { Link } from 'react-router-dom'
import Logo from './Logo'
import ThemeButton from './ThemeButton'
import Nav from './Nav'
import styles from './PageHeader.module.css'

type Props = {
  onToggleTheme: () => void
}

function PageHeader({ onToggleTheme }: Props) {
  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logoLink} aria-label="Voltar para a Home">
        <Logo />
      </Link>
      <Nav compact>
        <ThemeButton iconOnly onToggle={onToggleTheme} />
      </Nav>
    </header>
  )
}

export default PageHeader