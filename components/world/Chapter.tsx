import type { ReactNode } from 'react'
import { gates } from '@/data/headerNavLinks'
import { Icon, Lettering } from './PixelArt'

export default function Chapter({
  name,
  children,
}: {
  name: (typeof gates)[number]['title']
  children: ReactNode
}) {
  const gate = gates.find((item) => item.title === name)!
  return (
    <div className="chapter game-frame" data-scene={name}>
      <h1>
        <Lettering text={name} />
      </h1>
      <p>
        <span style={{ color: gate.color }}>
          <Icon name={gate.icon} />
        </span>
        {children}
      </p>
    </div>
  )
}
