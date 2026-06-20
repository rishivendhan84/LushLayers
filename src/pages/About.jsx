import { useNavigate } from 'react-router-dom'
import { WorldMap } from '../components/Illustrations.jsx'
import Ornament from '../components/Ornament.jsx'
import { bridal } from '../images.js'

const VALUES = [
  { title: 'Our Mission', body: 'To deliver premium quality customized garments that inspire confidence and celebrate every moment.', icon: <path d="M12 2 4 6v6c0 5 3.5 8 8 10 4.5-2 8-5 8-10V6z" /> },
  { title: 'Our Vision', body: 'To be a global leader in faith-based and celebration wear with unmatched quality and service.', icon: (<><circle cx="12" cy="12" r="3" /><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z" /></>) },
  { title: 'Our Values', body: 'Integrity, creativity, compassion and commitment to excellence in every stitch.', icon: <path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z" /> },
  { title: 'Our Promise', body: 'Personalized designs, premium fabrics and timely delivery across the world.', icon: (<><path d="m9 12 2 2 4-4" /><circle cx="12" cy="12" r="9" /></>) },
]

const REGIONS = [
  { name: 'North America', list: 'USA, Canada' },
  { name: 'Europe', list: 'UK, Germany, France, Italy & more' },
  { name: 'Middle East', list: 'UAE, Saudi Arabia, Qatar & more' },
  { name: 'Asia', list: 'India, Singapore, Malaysia & more' },
  { name: 'Australia', list: 'Australia, New Zealand & more' },
]

const STATS = [
  { num: '5000+', label: 'Happy Customers' },
  { num: '20+', label: 'Countries Delivered' },
  { num: '10+', label: 'Years of Excellence' },
  { num: '100%', label: 'Custom Made' },
]

export default function About() {
  const navigate = useNavigate()

  return (
    <main className="page">
      <section className="about-hero">
        <div className="about-copy">
          <span className="eyebrow">About</span>
          <h1>Lush &amp; Layers</h1>
          <div className="rule" />
          <p>
            Lush &amp; Layers is a premium custom fashion house dedicated to crafting{' '}
            <em>elegant, faith-inspired</em> and celebration-ready garments.
          </p>
          <p>
            From <em>church vestments</em> to bridal couture, dance costumes to men's apparels, we
            blend tradition, creativity and premier craftsmanship to create outfits that tell your
            story.
          </p>
          <button className="btn ghost" onClick={() => navigate('/contact')} style={{ marginTop: 12 }}>
            Start Your Commission
          </button>
        </div>
        <div className="about-pic">
          <img src={bridal} alt="Lush & Layers bridal couture" />
        </div>
      </section>

      <section className="values">
        <div className="wrap">
          <div className="value-grid">
            {VALUES.map((v) => (
              <div className="val" key={v.title}>
                <div className="ic">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                    {v.icon}
                  </svg>
                </div>
                <h4>{v.title}</h4>
                <p>{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="world">
        <div className="wrap">
          <h2>We Deliver Worldwide</h2>
          <Ornament />
          <div className="world-layout">
            <div className="map-wrap">
              <WorldMap />
            </div>
            <div className="regions">
              {REGIONS.map((r) => (
                <div className="region" key={r.name}>
                  <b>{r.name}</b>
                  <span>{r.list}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="wrap">
          {STATS.map((s) => (
            <div className="stat" key={s.label}>
              <b>{s.num}</b>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
