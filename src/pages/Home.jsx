import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import FeatureStrip from '../components/FeatureStrip.jsx'
import CollectionCard from '../components/CollectionCard.jsx'
import Ornament from '../components/Ornament.jsx'
import { banner, church, dance, bridal, groom } from '../images.js'

const COLLECTIONS = [
  { tone: 'hp1', img: church, title: 'Church Vestments & Stole', tagline: 'Grace in Every Thread' },
  { tone: 'hp2', img: dance, title: "Children's Costumes", tagline: 'Designed for Movement' },
  { tone: 'hp3', img: bridal, title: 'Bridal & Bridesmaids', tagline: 'Timeless Elegance' },
  { tone: 'hp4', img: groom, title: "Groom & Men's Apparels", tagline: 'Distinct Style' },
]

const STORIES = [
  { av: 'RT', quote: 'The vestments were absolutely beautiful and of premium quality. Truly befitting for our church ceremony.', nm: 'Rev. Thomas', loc: 'Kerala, India' },
  { av: 'AD', quote: 'The dance costumes were comfortable, elegant and perfect for our performance.', nm: 'Ananya Dance Academy', loc: 'Bangalore, India' },
  { av: 'SM', quote: 'My wedding dress was beyond my dreams. Thank you Lush & Layers for making my day extra special.', nm: 'Sneha Maria', loc: 'Dubai' },
  { av: 'JC', quote: 'The best custom tailoring experience! The fit, the fabric — everything was perfect.', nm: 'James & Co.', loc: 'London, UK' },
]

export default function Home() {
  const navigate = useNavigate()
  const [dot, setDot] = useState(0)

  return (
    <main className="page">
      <section className="hero">
        <div className="hero-art">
          <div className="hero-pane hp1"><div><img src={church} alt="" /></div></div>
          <div className="hero-pane hp2"><div><img src={dance} alt="" /></div></div>
          <div className="hero-pane hp3"><div><img src={bridal} alt="" /></div></div>
          <div className="hero-pane hp4"><div><img src={groom} alt="" /></div></div>
        </div>
        <div className="hero-veil" />
        <div className="wrap hero-inner">
          <span className="eyebrow">Bespoke Couture House</span>
          <h1 style={{ marginTop: 14 }}>
            Crafted for <em>Grace.</em>
            <br />
            Designed for <em>You.</em>
          </h1>
          <p className="sub">
            Premium custom garments for sacred ceremonies, celebrations and every cherished
            milestone — tailored thread by thread.
          </p>
          <button className="btn gold" onClick={() => navigate('/category')}>
            Explore Collections
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </section>

      <FeatureStrip />

      <section className="sec">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Our Atelier</span>
            <h2>Explore Our Collections</h2>
            <Ornament />
          </div>
          <div className="coll-grid">
            {COLLECTIONS.map((c) => (
              <CollectionCard key={c.title} {...c} more="Explore Now" to="/category" />
            ))}
          </div>
        </div>
      </section>

      <section
        className="promo"
        onClick={() => navigate('/category')}
        role="link"
        aria-label="Crafted for grace, designed for you — explore our collections"
      >
        <img src={banner} alt="Crafted for grace. Designed for you. — explore our collections" />
      </section>

      <section className="sec stories">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Testimonials</span>
            <h2>Our Success Stories</h2>
            <p>Real Stories. Real Happiness.</p>
          </div>
          <div className="story-grid">
            {STORIES.map((s) => (
              <div className="story" key={s.av}>
                <div className="av">{s.av}</div>
                <p className="quote">{s.quote}</p>
                <div className="mark">&#10078;</div>
                <div className="nm">{s.nm}</div>
                <div className="loc">{s.loc}</div>
              </div>
            ))}
          </div>
          <div className="dots">
            {[0, 1, 2].map((i) => (
              <i key={i} className={dot === i ? 'on' : undefined} onClick={() => setDot(i)} />
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
