import Image from './Image'
import Link from './Link'
import { Icon } from './world/PixelArt'

interface CardProps {
  title: string
  description: string
  imgSrc?: string
  isIcon?: boolean
  href?: string
}

export default function Card({ title, description, imgSrc, isIcon, href }: CardProps) {
  const image = imgSrc && (
    <Image alt={title} src={imgSrc} width={isIcon ? 128 : 544} height={isIcon ? 128 : 360} />
  )
  return (
    <article className="paper project-card">
      {image && (
        <div className="project-art" data-icon={isIcon}>
          {href ? (
            <Link href={href} aria-label={title}>
              {image}
            </Link>
          ) : (
            image
          )}
        </div>
      )}
      <h2>{href ? <Link href={href}>{title}</Link> : title}</h2>
      <p>{description}</p>
      {href && (
        <Link href={href} className="journal-button" aria-label={`Link to ${title}`}>
          查看项目 <Icon name="arrow" />
        </Link>
      )}
    </article>
  )
}
