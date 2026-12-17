import { useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'

const controls: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0],
  KeyA: [-1, 0],
  ArrowRight: [1, 0],
  KeyD: [1, 0],
  ArrowUp: [0, -1],
  KeyW: [0, -1],
  ArrowDown: [0, 1],
  KeyS: [0, 1],
}

type Point = { x: number; y: number }
type Gate = Point & { href: string; radius: number }
const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n))

export function useMovement(chime: (notes: number[]) => void) {
  const router = useRouter()
  const map = useRef<HTMLDivElement>(null)
  const player = useRef<HTMLDivElement>(null)
  const marker = useRef<HTMLDivElement>(null)
  const walk = useRef<(target: Point | string) => void>(() => {})
  const stop = useRef(() => {})

  useEffect(() => {
    const scene = map.current!
    const hero = player.current!
    const destination = marker.current!
    const keys = new Set<string>()
    let gates: Gate[] = []
    let width = 0,
      height = 0
    let x = 0,
      y = 0
    let goal: Point | Gate | undefined
    let frame = 0,
      lastTime = 0
    let entering = false
    let timer: number

    function draw() {
      hero.style.left = x + 'px'
      hero.style.top = y + 'px'
    }

    function halt() {
      cancelAnimationFrame(frame)
      frame = 0
      keys.clear()
      goal = undefined
      destination.hidden = true
      hero.dataset.walking = 'false'
    }
    stop.current = halt

    // Read the actual responsive layout so that each hit area follows its artwork.
    function resize() {
      halt()
      x = (width ? x / width : 0.5) * scene.clientWidth
      y = (height ? y / height : 0.565) * scene.clientHeight
      width = scene.clientWidth
      height = scene.clientHeight
      gates = Array.from(scene.querySelectorAll<HTMLElement>('[data-gate]'), (el) => ({
        href: el.dataset.gate!,
        x: el.offsetLeft,
        y: el.offsetTop - el.offsetWidth * 0.16,
        radius: el.offsetWidth * 0.29,
      }))
      draw()
    }
    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(scene)

    function enter(gate: Gate) {
      entering = true
      halt()
      x = gate.x
      y = gate.y
      draw()
      hero.dataset.entering = 'true'
      chime([523, 659, 784, 1047])
      timer = window.setTimeout(() => router.push(gate.href), 300)
    }

    function bounds(px: number, py: number) {
      const portrait = width < height
      const edge = portrait ? 0.12 : 0.1
      return {
        x: clamp(px, width * edge, width * (1 - edge)),
        y: clamp(py, height * (portrait ? 0.22 : 0.26), height * 0.84),
      }
    }

    function tick(now: number) {
      const dt = clamp((now - lastTime) / 1000, 0.001, 0.05)
      lastTime = now
      const step = clamp(Math.hypot(width, height) * 0.24, 195, 680) * dt
      let dx = 0,
        dy = 0
      if (goal) {
        dx = goal.x - x
        dy = goal.y - y
      } else {
        for (const key of keys) {
          dx += controls[key][0]
          dy += controls[key][1]
        }
      }
      const distance = Math.hypot(dx, dy)
      const scale = goal ? Math.min(step, distance) : step
      const next = bounds(x + (dx / (distance || 1)) * scale, y + (dy / (distance || 1)) * scale)
      const moved = x !== next.x || y !== next.y
      if (Math.abs(dx) > 0.01) hero.dataset.facing = dx < 0 ? 'left' : 'right'
      x = next.x
      y = next.y
      draw()

      // A direct portal click keeps its chosen destination even when crossing another gate.
      const gate = gates.find(
        (g) =>
          (!goal || !('href' in goal) || goal.href === g.href) &&
          Math.hypot(x - g.x, y - g.y) <= g.radius
      )
      if (gate) return enter(gate)
      if (!moved || (goal && distance <= step)) {
        frame = 0
        goal = undefined
        destination.hidden = true
        hero.dataset.walking = 'false'
        return
      }
      hero.dataset.walking = 'true'
      frame = requestAnimationFrame(tick)
    }

    function start() {
      if (!frame) {
        lastTime = performance.now() - 16
        tick(performance.now())
      }
    }

    walk.current = (target) => {
      if (entering) return
      halt()
      goal =
        typeof target === 'string'
          ? gates.find((g) => g.href === target)
          : bounds(target.x, target.y)
      if (!goal) return
      destination.style.left = goal.x + 'px'
      destination.style.top = goal.y + 'px'
      destination.hidden = false
      chime([660])
      start()
    }

    function onKey(event: KeyboardEvent) {
      if (
        entering ||
        !controls[event.code] ||
        event.defaultPrevented ||
        event.altKey ||
        event.metaKey ||
        event.ctrlKey
      )
        return
      if (
        document.querySelector('dialog[open]') ||
        (event.target instanceof HTMLElement &&
          (event.target.isContentEditable ||
            event.target.closest('input,textarea,select,[role="dialog"]')))
      )
        return
      event.preventDefault()
      if (event.repeat) return
      goal = undefined
      destination.hidden = true
      keys.add(event.code)
      start()
    }
    function release(event: KeyboardEvent) {
      if (!keys.delete(event.code)) return
      if (keys.size) start()
      else halt()
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('keyup', release)
    window.addEventListener('blur', halt)
    return () => {
      halt()
      clearTimeout(timer)
      observer.disconnect()
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('keyup', release)
      window.removeEventListener('blur', halt)
    }
  }, [router, chime])

  return { map, player, marker, walk, stop }
}
