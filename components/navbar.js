import NextLink from 'next/link'
import { FiGithub } from 'react-icons/fi'
import ThemeToggleButton from './theme-toggle-button'

const Navbar = ({ path }) => (
  <header className="masthead">
    <nav className="site-width masthead-inner" aria-label="Main navigation">
      <NextLink className="wordmark" href="/" aria-label="Xialin He, homepage">
        <span className="name-seal" aria-hidden="true" lang="zh">何</span>
        <span>Xialin He</span>
      </NextLink>
      <div className="nav-links">
        <NextLink href="/" aria-current={path === '/' ? 'page' : undefined}>Home</NextLink>
        <NextLink href="/publications/" aria-current={path === '/publications' ? 'page' : undefined}>Publications</NextLink>
        <a className="nav-github" aria-label="GitHub" href="https://github.com/mulinjiu" target="_blank" rel="noopener noreferrer">
          <span>GitHub ↗</span><FiGithub aria-hidden="true" />
        </a>
      </div>
      <ThemeToggleButton />
    </nav>
  </header>
)

export default Navbar
