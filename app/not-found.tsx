import Link from '@/components/Link'
import { Icon, Lettering } from '@/components/world/PixelArt'

export default function NotFound() {
  return (
    <div className="game-frame lost">
      <h1>
        <Lettering text="404" />
      </h1>
      <p>这条小径没有通往任何页面。</p>
      <Link href="/" className="journal-button">
        <Icon name="portal" />
        返回首页地图
      </Link>
    </div>
  )
}
