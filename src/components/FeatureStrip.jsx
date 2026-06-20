const FEATURES = [
  {
    title: 'Premium Quality',
    note: 'Finest fabrics & finishes',
    icon: <path d="M12 2 4 6v6c0 5 3.5 8 8 10 4.5-2 8-5 8-10V6z" />,
  },
  {
    title: 'Custom Tailored',
    note: 'Designed just for you',
    icon: <path d="M6 3v6a6 6 0 0 0 12 0V3M9 21h6M12 15v6" />,
  },
  {
    title: 'Worldwide Delivery',
    note: 'Shipped across the globe',
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c4 4 4 14 0 18M12 3c-4 4-4 14 0 18" />
      </>
    ),
  },
  {
    title: 'Secure Payments',
    note: 'Safe & trusted checkout',
    icon: (
      <>
        <rect x="3" y="11" width="18" height="11" rx="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </>
    ),
  },
]

export default function FeatureStrip() {
  return (
    <div className="strip">
      <div className="wrap">
        {FEATURES.map((f) => (
          <div className="feat" key={f.title}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
              {f.icon}
            </svg>
            <div>
              <b>{f.title}</b>
              <span>{f.note}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
