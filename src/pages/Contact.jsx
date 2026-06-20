import { useRef, useState } from 'react'
import { WorldMap } from '../components/Illustrations.jsx'
import FeatureStrip from '../components/FeatureStrip.jsx'
import Ornament from '../components/Ornament.jsx'

const CONTACT_LINES = [
  { icon: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.4 1.9.6 2.9.7a2 2 0 0 1 1.7 2z" />, text: '+91 12345 67890' },
  { icon: (<><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m2 6 10 7 10-7" /></>), text: 'hello@lushandlayers.com' },
  { icon: (<><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" /></>), text: 'Kerala, India' },
]

const SOCIALS = [
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>,
  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 9h3V6h-3c-2 0-3 1.5-3 3.5V11H8v3h3v7h3v-7h2.5l.5-3H14V9.5c0-.3.2-.5.5-.5z" /></svg>,
  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3a9 9 0 0 0-3 17.5c-.1-.7-.1-1.8 0-2.6l1.2-5s-.3-.6-.3-1.5c0-1.4.8-2.4 1.8-2.4.9 0 1.3.6 1.3 1.5 0 .9-.6 2.2-.9 3.5-.2 1 .5 1.9 1.6 1.9 1.9 0 3.2-2.4 3.2-5.3 0-2.2-1.5-3.8-4.1-3.8a4.6 4.6 0 0 0-4.8 4.6c0 .9.3 1.5.7 2 .1.2.2.3.1.5l-.2 1c0 .3-.2.4-.5.2-1.3-.5-1.9-2-1.9-3.6 0-2.7 2.3-5.9 6.8-5.9 3.6 0 6 2.6 6 5.4 0 3.7-2 6.4-5 6.4-1 0-2-.5-2.3-1.2l-.6 2.5c-.2.8-.7 1.8-1.1 2.4A9 9 0 1 0 12 3z" /></svg>,
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="2" y="5" width="20" height="14" rx="4" /><path d="m10 9 5 3-5 3z" fill="currentColor" /></svg>,
]

export default function Contact() {
  const formRef = useRef(null)
  const [sent, setSent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    formRef.current?.reset()
    setSent(true)
    setTimeout(() => setSent(false), 2200)
  }

  return (
    <main className="page">
      <section className="pbanner" style={{ padding: '52px 0' }}>
        <div className="wrap">
          <span className="eyebrow" style={{ color: 'var(--gold-3)' }}>
            We'd Love To Hear From You
          </span>
          <h1 style={{ marginTop: 8 }}>Contact Us</h1>
        </div>
      </section>

      <div className="wrap contact">
        <div className="contact-grid">
          <div className="gt">
            <h2>Get In Touch</h2>
            <Ornament />
            <p className="intro">
              We would love to hear from you. Reach out for{' '}
              <em>custom orders, collaborations</em> or any inquiries.
            </p>
            {CONTACT_LINES.map((l) => (
              <div className="cline" key={l.text}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  {l.icon}
                </svg>
                {l.text}
              </div>
            ))}
            <div className="follow">
              <span>Follow Us</span>
              <div className="socials">
                {SOCIALS.map((svg, i) => (
                  <a key={i} href="#" aria-label="Social link">
                    {svg}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="sm">
            <h2>Send Us A Message</h2>
            <Ornament />
            <form className="form" ref={formRef} onSubmit={handleSubmit}>
              <input type="text" placeholder="Your Name" required />
              <input type="email" placeholder="Email Address" required />
              <select required defaultValue="">
                <option value="" disabled>
                  Select Category
                </option>
                <option>Church Vestments</option>
                <option>Bridal Wear</option>
                <option>Dance Costumes</option>
                <option>Men's Apparels</option>
                <option>Custom Order</option>
              </select>
              <textarea placeholder="Your Message" required />
              <button className="btn" type="submit" style={sent ? { background: 'var(--gold)' } : undefined}>
                {sent ? 'Message Sent ✓' : 'Send Message'}
              </button>
            </form>
          </div>

          <div className="wd">
            <h2 style={{ fontSize: '1.4rem' }}>We Deliver Worldwide</h2>
            <p>
              From your special day to sacred moments, we deliver across multiple regions and
              countries.
            </p>
            <WorldMap />
          </div>
        </div>
      </div>

      <FeatureStrip />
    </main>
  )
}
