import { ArrowUpRight, Play } from 'lucide-react'
import broadcastStill from './assets/media/ytn-the-prompt-plus-2026-12-12.webp'
import './MediaAppearance.css'

const episodeUrl = 'https://www.ytn.co.kr/replay/view.php?idx=291&key=202612120451165042'

export default function MediaAppearance({ appearance, newTabLabel }) {
  const linkLabel = `${appearance.cta} (${newTabLabel})`

  return (
    <article className="media-appearance" aria-labelledby="media-appearance-heading">
      <figure className="media-appearance-visual">
        <a className="media-appearance-image-link" href={episodeUrl} target="_blank" rel="noopener noreferrer" aria-label={linkLabel}>
          <img
            src={broadcastStill}
            alt={appearance.imageAlt}
            width="1179"
            height="668"
            loading="lazy"
            decoding="async"
          />
          <span className="media-appearance-play" aria-hidden="true"><Play size={22} fill="currentColor" /></span>
        </a>
        <figcaption>{appearance.imageCredit}</figcaption>
      </figure>

      <div className="media-appearance-copy">
        <div className="media-appearance-meta">
          <span className="media-appearance-badge">{appearance.label}</span>
          <time dateTime="2026-12-12">{appearance.date}</time>
        </div>
        <h3 id="media-appearance-heading">{appearance.title}</h3>
        <p className="media-appearance-episode">{appearance.episodeTitle}</p>
        <p className="media-appearance-description">{appearance.description}</p>
        <a className="text-link media-appearance-link" href={episodeUrl} target="_blank" rel="noopener noreferrer" aria-label={linkLabel}>
          {appearance.cta}<ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>
    </article>
  )
}
