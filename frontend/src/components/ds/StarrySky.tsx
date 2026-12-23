import { useEffect, useRef, type HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

type Star = {
  x: number
  y: number
  r: number
  a: number
  v: number
  color: string
  twinkle: number
  phase: number
  deep: number
  halo: number
  big?: boolean
}

type Zone = { x: number; y: number; w: number; h: number }

const PALETTES = {
  dark: {
    tints: ['#c77dff', '#c77dff', '#b06bff', '#c4b0ff', '#a78bfa', '#efeaff'],
    companion: '#c77dff',
    halo: ['rgba(190,100,255,0.9)', 'rgba(160,65,240,0.42)', 'rgba(125,50,215,0.1)', 'rgba(110,40,200,0)'],
  },
  light: {
    tints: ['#a23fd0', '#a23fd0', '#6d3be0', '#6d3be0', '#6d3be0', '#3b2a7a'],
    companion: '#a23fd0',
    halo: ['rgba(155,107,245,0.55)', 'rgba(155,107,245,0.26)', 'rgba(155,107,245,0.07)', 'rgba(155,107,245,0)'],
  },
}

type Palette = (typeof PALETTES)['dark']

const currentPalette = (): Palette =>
  document.documentElement.dataset.theme === 'light' ? PALETTES.light : PALETTES.dark

const SEED = 2027
const PAD = 60
/** The drift is slow: 30 frames a second look the same and save battery. */
const FRAME_MS = 28
const MAX_CANVAS_PIXELS = 9e6

function buildSky(w: number, h: number, stars: number, glowing: number, palette: Palette): Star[] {
  const tall = Math.max(0.3, h / 810)
  const size = Math.min(3.2, (w * h) / 1166400)
  let s = SEED
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647
  const bell = () => (r() + r() + r() + r() - 2) / 2
  const tint = () => palette.tints[Math.floor(r() * 6)]!

  // positions are fractions of the sky, so any window size stays full
  const groups: { x: number; y: number; s: number }[] = []
  for (let i = 0; i < 26 * size; i++) groups.push({ x: r(), y: r(), s: 0.03 + r() * 0.08 })

  const sky: Star[] = []
  for (let i = 0; i < stars * size; i++) {
    let x = r()
    let y = r()
    if (r() < 0.38) {
      const g = groups[Math.floor(r() * groups.length)]!
      x = g.x + bell() * g.s
      y = g.y + (bell() * g.s * 1.8) / tall
    }
    const k = r() ** 5
    sky.push({
      x,
      y,
      r: 0.72 + k * 1.05,
      a: 0.55 + 0.35 * r() + 0.1 * k,
      v: 3 + k * 4,
      color: tint(),
      twinkle: 0.4 + r() * 1.8,
      phase: r() * 6.283,
      deep: r() < 0.3 ? 0.75 : 0.25,
      halo: k > 0.12 ? 4 + k * 7 : 0,
    })
  }

  // glowing stars: spread out, each often with a few small companions
  const placed: { x: number; y: number }[] = []
  for (let i = 0; i < glowing * size; i++) {
    let best = { x: 0, y: 0 }
    let far = -1
    for (let t = 0; t < 8; t++) {
      const x = r()
      const y = r()
      let near = 9
      for (const q of placed) {
        const dx = Math.min(Math.abs(q.x - x), 1 - Math.abs(q.x - x)) * 1.8
        near = Math.min(near, dx * dx + ((q.y - y) * tall) ** 2)
      }
      if (near > far) {
        far = near
        best = { x, y }
      }
    }
    placed.push(best)
    const k = r() ** 1.6
    const v = 5.5 + k * 3
    sky.push({
      ...best,
      r: 1.45 + k * 0.95,
      a: 1,
      v,
      color: tint(),
      twinkle: 0.4 + r() * 1.4,
      phase: r() * 6.283,
      deep: 0.4,
      halo: 14 + k * 14,
      big: true,
    })
    for (let j = Math.floor(r() * 4); j > 0; j--) {
      sky.push({
        x: best.x + bell() * 0.028,
        y: best.y + (bell() * 0.05) / tall,
        r: 0.7 + r() * 0.7,
        a: 0.9,
        v,
        color: palette.companion,
        twinkle: 0.5 + r(),
        phase: r() * 6.283,
        deep: 0.4,
        halo: 7,
        big: true,
      })
    }
  }
  return sky
}

function buildHalo(palette: Palette): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 128
  const c = canvas.getContext('2d')!
  const g = c.createRadialGradient(64, 64, 0, 64, 64, 64)
  ;[0, 0.2, 0.5, 1].forEach((stop, i) => g.addColorStop(stop, palette.halo[i]!))
  c.fillStyle = g
  c.fillRect(0, 0, 128, 128)
  return canvas
}

/** Stars fade behind text marked with `data-sky-quiet`. */
function fade(zones: Zone[], x: number, y: number, big?: boolean) {
  let a = 1
  for (const z of zones) {
    if (Math.abs(y - z.y) > z.h * 2) continue
    a *= 1 - Math.exp(-(((x - z.x) / z.w) ** 6) - ((y - z.y) / z.h) ** 6) * (big ? 0.92 : 0.6)
  }
  return a
}

type StarrySkyProps = HTMLAttributes<HTMLDivElement> & {
  stars?: number
  glowing?: number
  speed?: number
  /** Keeps the sky still while the content scrolls. */
  fixed?: boolean
}

/** The animated sky behind every page. Use one per page. */
export function StarrySky({
  stars = 1100,
  glowing = 24,
  speed = 1,
  fixed,
  className,
  children,
  ...props
}: StarrySkyProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const root = rootRef.current
    const canvas = canvasRef.current
    const c = canvas?.getContext('2d')
    if (!root || !canvas || !c) return

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)')
    let palette = currentPalette()
    let halo = buildHalo(palette)
    let sky: Star[] = []
    let key = ''
    let w = 0
    let h = 0
    let d = 1
    let time = 0
    let raf = 0

    const fit = () => {
      w = canvas.clientWidth
      h = canvas.clientHeight
      d = Math.min(
        2,
        window.devicePixelRatio || 1,
        Math.max(1, Math.sqrt(MAX_CANVAS_PIXELS / Math.max(1, w * h))),
      )
      const pw = Math.round(w * d)
      const ph = Math.round(h * d)
      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw
        canvas.height = ph
      }
      const nextKey = `${Math.round(h / 200)}/${Math.round(w / 200)}`
      if (key !== nextKey) {
        key = nextKey
        sky = buildSky(w, h, stars, glowing, palette)
      }
    }

    const draw = (dt: number) => {
      fit()
      if (!w || !h) return
      time += dt
      const travel = time * speed

      const box = canvas.getBoundingClientRect()
      const zones = Array.from(root.querySelectorAll('[data-sky-quiet]'), (node): Zone => {
        const b = node.getBoundingClientRect()
        return {
          x: b.left - box.left + b.width / 2,
          y: b.top - box.top + b.height / 2,
          w: b.width / 2 + 40,
          h: b.height / 2 + 30,
        }
      })
      const from = -box.top - PAD
      const to = window.innerHeight - box.top + PAD

      c.setTransform(d, 0, 0, d, 0, 0)
      c.globalAlpha = 1
      c.clearRect(0, 0, w, h)
      const W = w + PAD * 2
      const H = h + PAD * 2
      for (const p of sky) {
        // nearer stars drift faster, which gives the depth
        const x = ((((p.x * W - travel * p.v) % W) + W) % W) - PAD
        const y = ((((p.y * H + travel * p.v * 0.12) % H) + H) % H) - PAD
        if (y < from || y > to) continue
        const twinkle = 1 - p.deep * (0.5 + 0.5 * Math.sin(time * p.twinkle + p.phase))
        const a = p.a * twinkle * fade(zones, x, y, p.big)
        if (p.halo) {
          const g = p.halo * (0.85 + 0.15 * twinkle)
          c.globalAlpha = a * (p.big ? 0.8 : 0.6)
          c.drawImage(halo, x - g, y - g, g * 2, g * 2)
        }
        c.globalAlpha = a
        c.fillStyle = p.color
        c.beginPath()
        c.arc(x, y, p.r, 0, 6.283)
        c.fill()
      }
    }

    const start = () => {
      cancelAnimationFrame(raf)
      draw(0)
      if (calm.matches) return
      let last = 0
      const loop = (t: number) => {
        raf = requestAnimationFrame(loop)
        if (last && t - last < FRAME_MS) return
        draw(last ? Math.min(0.05, (t - last) / 1000) : 0)
        last = t
      }
      raf = requestAnimationFrame(loop)
    }

    // under reduced motion nothing redraws by itself
    const redrawIfCalm = () => {
      if (calm.matches) draw(0)
    }
    const restyle = () => {
      palette = currentPalette()
      halo = buildHalo(palette)
      key = ''
      redrawIfCalm()
    }

    start()
    const themeObserver = new MutationObserver(restyle)
    themeObserver.observe(document.documentElement, { attributeFilter: ['data-theme'] })
    const sizeObserver = new ResizeObserver(redrawIfCalm)
    sizeObserver.observe(canvas)
    calm.addEventListener('change', start)
    window.addEventListener('scroll', redrawIfCalm, { passive: true })

    return () => {
      cancelAnimationFrame(raf)
      themeObserver.disconnect()
      sizeObserver.disconnect()
      calm.removeEventListener('change', start)
      window.removeEventListener('scroll', redrawIfCalm)
    }
  }, [stars, glowing, speed])

  return (
    <div ref={rootRef} className={cn('mg-sky', fixed && 'mg-sky--fixed', className)} {...props}>
      <canvas ref={canvasRef} aria-hidden className="mg-sky__canvas" />
      {children}
    </div>
  )
}
