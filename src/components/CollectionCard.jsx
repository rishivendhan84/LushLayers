import { useNavigate } from 'react-router-dom'

// A garment card with gradient backdrop + photo (or line-art fallback).
// Pass `img` for a real photograph, or `Art` for an injected SVG illustration.
// `to` is the route it navigates to on click.
export default function CollectionCard({ tone, Art, img, title, tagline, more, to }) {
  const navigate = useNavigate()
  return (
    <article className="cc" onClick={() => navigate(to)}>
      <div className={`pic ${tone}`}>
        {img ? <img src={img} alt={title} loading="lazy" /> : Art && <Art />}
      </div>
      <div className="info">
        <h3>{title}</h3>
        {tagline && <em>{tagline}</em>}
        {more && <span className="more">{more}</span>}
      </div>
    </article>
  )
}
