import { Link, NavLink } from 'react-router-dom'

const MENU = [
  { to: '/', label: 'Home' },
  { to: '/category', label: 'Category' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact Us' },
]

export default function Header() {
  return (
    <header>
      <div className="wrap nav">
        <Link to="/" className="brand">
          <div className="mono">LL</div>
          <div>
            <div className="bt">Lush &amp; Layers</div>
            <div className="bs">Elite Elegance in Every Layer</div>
          </div>
        </Link>

        <ul className="menu">
          {MENU.map((m) => (
            <li key={m.to}>
              <NavLink
                to={m.to}
                end={m.to === '/'}
                className={({ isActive }) => (isActive ? 'on' : undefined)}
              >
                {m.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="icons">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <circle cx="12" cy="8" r="4" />
            <path d="M5 21c0-3.9 3.1-7 7-7s7 3.1 7 7" />
          </svg>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M6 6h15l-1.5 9h-12z" />
            <circle cx="9" cy="20" r="1.4" />
            <circle cx="18" cy="20" r="1.4" />
            <path d="M6 6 5 3H2" />
          </svg>
        </div>
      </div>
    </header>
  )
}
