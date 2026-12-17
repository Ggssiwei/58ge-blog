'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import headerNavLinks from '@/data/headerNavLinks'
import { Icon, Lettering } from '@/components/world/PixelArt'
import { useMovement } from '@/components/world/useMovement'
import styles from './world.module.css'

const gates = [
  { href: '/blog', icon: 'book', color: '#69eaff', hue: 0 },
  { href: '/projects', icon: 'folder', color: '#e2aeff', hue: 75 },
  { href: '/tags', icon: 'tag', color: '#ffce61', hue: 201 },
  { href: '/about', icon: 'person', color: '#6dffac', hue: -57 },
] as const

function useSounds() {
  const [sound, setSound] = useState(false)
  const audio = useRef<AudioContext | null>(null)
  useEffect(
    () => () => {
      void audio.current?.close()
    },
    []
  )
  const chime = useCallback((notes: number[]) => {
    const ctx = audio.current
    if (!ctx || ctx.state === 'closed') return
    void ctx.resume()
    notes.forEach((note, i) => {
      const tone = ctx.createOscillator()
      const gain = ctx.createGain()
      const at = ctx.currentTime + i * 0.075
      tone.type = 'triangle'
      tone.frequency.value = note
      gain.gain.setValueAtTime(0.1, at)
      gain.gain.exponentialRampToValueAtTime(0.001, at + 0.19)
      tone.connect(gain).connect(ctx.destination)
      tone.start(at)
      tone.stop(at + 0.2)
    })
  }, [])
  function toggleSound() {
    if (audio.current) {
      void audio.current.close()
      audio.current = null
    } else {
      audio.current = new AudioContext()
      chime([523, 784])
    }
    setSound(Boolean(audio.current))
  }
  return { sound, toggleSound, chime }
}

export default function Main({ title }: { title: string }) {
  const help = useRef<HTMLDialogElement>(null)
  const { sound, toggleSound, chime } = useSounds()
  const { map, player, marker, walk, stop } = useMovement(chime)
  const [fullscreen, setFullscreen] = useState(false)
  const [canExpand, setCanExpand] = useState(false)
  useEffect(() => {
    function sync() {
      setFullscreen(Boolean(document.fullscreenElement))
      setCanExpand(Boolean(document.fullscreenEnabled))
    }
    sync()
    document.addEventListener('fullscreenchange', sync)
    return () => document.removeEventListener('fullscreenchange', sync)
  }, [])

  return (
    <div className={styles.world} ref={map}>
      <button
        type="button"
        tabIndex={-1}
        aria-label="点击地图移动"
        className={styles.terrain}
        onClick={(event) => walk.current({ x: event.clientX, y: event.clientY })}
      />

      <div className={styles.motes} aria-hidden="true">
        {Array.from({ length: 28 }, (_, i) => (
          <i
            key={i}
            style={{
              left: ((i * 37) % 99) + '%',
              top: ((i * 53) % 95) + 5 + '%',
              animationDelay: -i * 0.79 + 's',
              animationDuration: 4 + (i % 5) + 's',
            }}
          />
        ))}
      </div>

      <nav aria-label="传送门">
        {gates.map(({ href, icon, color, hue }) => {
          const label = headerNavLinks.find((link) => link.href === href)!.title
          return (
            <Link
              key={href}
              href={href}
              data-gate={href}
              className={styles.gate}
              style={{ '--accent': color, '--hue': hue + 'deg' } as CSSProperties}
              onNavigate={(event) => {
                event.preventDefault()
                walk.current(href)
              }}
            >
              <span className={styles.arch} />
              <span className={styles.label}>
                <Icon name={icon} />
                <Lettering text={label} />
              </span>
              <span className={styles.magic} aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </Link>
          )
        })}
      </nav>

      <div ref={marker} hidden className={styles.destination} />
      <div
        ref={player}
        className={styles.hero}
        role="img"
        aria-label="背着键盘，穿红格子衬衫和牛仔裤的冒险者"
      >
        <span className={styles.pointer}>
          <Icon name="marker" />
        </span>
        <div className={styles.sprite}>
          <i />
          <i />
          <i />
        </div>
      </div>

      <div className={styles.profile}>
        <div className={styles.portrait} />
        <div>
          <h1>
            <Lettering text={title} />
          </h1>
          <div className={styles.health} aria-hidden="true">
            <Icon name="heart" />
            <Icon name="heart" />
            <Icon name="heart" />
            <span>Lv. 58</span>
          </div>
        </div>
      </div>

      <div className={styles.tools}>
        <button
          type="button"
          title={sound ? '关闭音效' : '开启音效'}
          aria-pressed={sound}
          onClick={toggleSound}
        >
          <Icon name={sound ? 'audio' : 'mute'} />
        </button>
        <button
          type="button"
          title="操作说明"
          onClick={() => {
            stop.current()
            help.current?.showModal()
          }}
        >
          <Icon name="help" />
        </button>
        {canExpand && (
          <button
            type="button"
            title={fullscreen ? '退出全屏' : '进入全屏'}
            onClick={() =>
              fullscreen ? document.exitFullscreen() : document.documentElement.requestFullscreen()
            }
          >
            <Icon name={fullscreen ? 'shrink' : 'expand'} />
          </button>
        )}
      </div>

      <div className={styles.hints}>
        <span className={styles.keys}>
          {['W', 'A', 'S', 'D'].map((key) => (
            <kbd key={key}>{key}</kbd>
          ))}
          <b>/</b>
          {['←', '↑', '↓', '→'].map((key) => (
            <kbd key={key}>{key}</kbd>
          ))}
          移动
        </span>
        <span>
          <Icon name="mouse" />
          点击移动
        </span>
        <span>
          <Icon name="portal" />
          走进传送门跳转
        </span>
      </div>

      <dialog ref={help} className={styles.help} aria-labelledby="help-title">
        <h2 id="help-title">探索地图</h2>
        <p>
          点击或轻触草地，角色会走到指定位置。也可以按住 WASD 或方向键移动，同时按两个方向就能斜走。
        </p>
        <p>
          走进传送门，或直接点击门和上方的名称，就能前往对应页面。用 Tab
          选中传送门后按回车也可以出发。
        </p>
        <p>在其他页面点击左上角的博客标志，即可回到这里。</p>
        <form method="dialog">
          <button type="submit">返回地图</button>
        </form>
      </dialog>
    </div>
  )
}
