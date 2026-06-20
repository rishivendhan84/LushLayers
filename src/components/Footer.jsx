import { Link } from 'react-router-dom'

const FOOT_FEATS = [
  { label: 'Secure Payments', icon: (<><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></>) },
  { label: 'Easy Returns', icon: (<><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /></>) },
  { label: 'Worldwide Shipping', icon: (<><path d="M1 7h13v9H1zM14 10h4l3 3v3h-7z" /><circle cx="6" cy="18" r="1.6" /><circle cx="18" cy="18" r="1.6" /></>) },
  { label: 'Dedicated Support', icon: (<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />) },
]

export default function Footer() {
  return (
    <footer>
      <div className="foot-top">
        <div className="wrap">
          {FOOT_FEATS.map((f) => (
            <div className="foot-feat" key={f.label}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                {f.icon}
              </svg>
              {f.label}
            </div>
          ))}
        </div>
      </div>

      <div className="wrap foot-main">
        <div className="foot-brand">
          <div className="mono">LL</div>
          <div className="bt">Lush &amp; Layers</div>
          <div className="bs">Elite Elegance in Every Layer</div>
          <p>Custom made for every moment that matters.</p>
        </div>

        <div className="foot-col">
          <h5>Quick Links</h5>
          <Link to="/">Home</Link>
          <Link to="/category">Category</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact Us</Link>
          <Link to="/about">Size Guide</Link>
        </div>

        <div className="foot-col">
          <h5>Customer Support</h5>
          <a>FAQs</a>
          <a>Shipping &amp; Delivery</a>
          <a>Returns &amp; Refunds</a>
          <a>Privacy Policy</a>
          <a>Terms &amp; Conditions</a>
        </div>

        <div className="foot-col news">
          <h5>Newsletter</h5>
          <p>Subscribe to get updates on new collections and offers.</p>
          <form className="field" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Enter your email" aria-label="Email address" />
            <button type="submit" aria-label="Subscribe">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </form>
        </div>
      </div>

      <div className="copy">© 2026 Lush &amp; Layers. All Rights Reserved. · Crafted with grace.</div>
    </footer>
  )
}
