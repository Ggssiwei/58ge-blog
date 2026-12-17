'use client'

import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react'
import { usePathname } from 'next/navigation'
import { type CSSProperties, useState } from 'react'
import Link from './Link'
import headerNavLinks, { gates } from '@/data/headerNavLinks'
import { Icon, Lettering } from './world/PixelArt'

export function NavLinks({ close }: { close?: () => void }) {
  const path = usePathname()
  return (close ? headerNavLinks : gates).map(({ title, href, color, icon }) => (
    <Link
      key={href}
      href={href}
      style={{ '--accent': color } as CSSProperties}
      aria-current={path === href || path.startsWith(href + '/') ? 'page' : undefined}
      onClick={close}
    >
      <Icon name={icon} />
      <Lettering text={title} />
    </Link>
  ))
}

export default function MobileNav() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <>
      <button
        className="game-menu"
        aria-label="Toggle Menu"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <Icon name="menu" />
      </button>
      <Dialog
        open={open}
        onClose={close}
        className="fixed inset-0 z-70 overflow-auto bg-slate-950/70 p-4"
      >
        <DialogPanel className="game-frame game-drawer">
          <DialogTitle className="sr-only">页面导航</DialogTitle>
          <button aria-label="关闭菜单" onClick={close}>
            ×
          </button>
          <nav className="game-links">
            <NavLinks close={close} />
          </nav>
        </DialogPanel>
      </Dialog>
    </>
  )
}
