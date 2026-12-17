import siteMetadata from '@/data/siteMetadata'
import Link from './Link'
import MobileNav, { NavLinks } from './MobileNav'
import ThemeSwitch from './ThemeSwitch'
import SearchButton from './SearchButton'
import { Icon, Lettering } from './world/PixelArt'

export default function Header() {
  return (
    <header className="game-bar game-frame">
      <Link
        className="game-brand"
        href="/"
        title="返回首页地图"
        aria-label={siteMetadata.headerTitle}
      >
        <span className="game-face" />
        <span>
          <Lettering text={siteMetadata.headerTitle} />
          <span className="game-hp" aria-hidden="true">
            <Icon name="heart" />
            <Icon name="heart" />
            <Icon name="heart" />
            <b>Lv. 58</b>
          </span>
        </span>
      </Link>
      <nav aria-label="主导航" className="game-links">
        <NavLinks />
      </nav>
      <div className="game-tools">
        <SearchButton />
        <ThemeSwitch />
        <MobileNav />
      </div>
    </header>
  )
}
