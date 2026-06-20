import { NavLink } from 'react-router-dom'

const TABS = [
  { to: '/', label: 'Home Page' },
  { to: '/category', label: 'Category Page' },
  { to: '/about', label: 'About Us Page' },
  { to: '/contact', label: 'Contact Us Page' },
]

// Mock-browser tab strip across the top of the site.
export default function TabBar() {
  return (
    <nav className="tabbar">
      {TABS.map((t) => (
        <NavLink
          key={t.to}
          to={t.to}
          end={t.to === '/'}
          className={({ isActive }) => (isActive ? 'tab active' : 'tab')}
        >
          {t.label}
        </NavLink>
      ))}
    </nav>
  )
}
