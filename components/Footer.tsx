import Link from './Link'
import siteMetadata from '@/data/siteMetadata'
import SocialIcon from './social-icons'
import { Icon } from './world/PixelArt'

export default function Footer() {
  return (
    <footer className="game-footer game-frame">
      <Link href="/">
        <Icon name="portal" />
        返回地图
      </Link>
      <div>
        {siteMetadata.author} · © {new Date().getFullYear()} ·{' '}
        <Link href="/">{siteMetadata.title}</Link>
      </div>
      <Link href="https://github.com/timlrx/tailwind-nextjs-starter-blog">
        Based on Tailwind Nextjs Theme
      </Link>
      <div className="flex gap-4">
        <SocialIcon kind="mail" href={`mailto:${siteMetadata.email}`} size={6} />
        <SocialIcon kind="github" href={siteMetadata.github} size={6} />
      </div>
    </footer>
  )
}
