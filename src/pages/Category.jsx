import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import FeatureStrip from '../components/FeatureStrip.jsx'
import CollectionCard from '../components/CollectionCard.jsx'
import { church, dance, bridal, groom } from '../images.js'

const CATEGORIES = [
  'Church Vestments & Stole',
  "Children's Dance Costumes",
  'Christian Bridal Wear',
  'Bridesmaids Dresses',
  "Groom & Men's Apparels",
  'Accessories',
]

const ITEMS = [
  { tone: 'hp1', img: church, title: 'Church Vestments & Stole' },
  { tone: 'hp2', img: dance, title: "Children's Dance Costumes" },
  { tone: 'hp3', img: bridal, title: 'Christian Bridal Wear & Bridesmaids' },
  { tone: 'hp4', img: groom, title: "Groom & Men's Apparels" },
]

export default function Category() {
  const navigate = useNavigate()
  const [active, setActive] = useState(0)

  return (
    <main className="page">
      <section className="pbanner">
        <div className="wrap">
          <span className="eyebrow" style={{ color: 'var(--gold-3)' }}>
            Browse The House
          </span>
          <h1 style={{ marginTop: 8 }}>Our Collections</h1>
          <div className="crumb">
            <Link to="/">Home</Link> &nbsp;/&nbsp; Collections
          </div>
        </div>
      </section>

      <div className="wrap cat-layout">
        <aside className="side">
          <h4>Categories</h4>
          <ul>
            {CATEGORIES.map((c, i) => (
              <li key={c} className={active === i ? 'on' : undefined} onClick={() => setActive(i)}>
                {c}
              </li>
            ))}
          </ul>
          <div className="custom-box">
            <div className="ic">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 3 9 7H5l2 4-2 4h4l3 4 3-4h4l-2-4 2-4h-4z" />
              </svg>
            </div>
            <h3>Custom Orders</h3>
            <p>Can't find what you're looking for? We create custom designs just for you.</p>
            <button className="btn" onClick={() => navigate('/contact')}>
              Enquire Now
            </button>
          </div>
        </aside>

        <div className="cat-grid">
          {ITEMS.map((item) => (
            <CollectionCard key={item.title} {...item} to="/contact" />
          ))}
        </div>
      </div>

      <FeatureStrip />
    </main>
  )
}
