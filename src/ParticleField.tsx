import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { reduced } from './shared'

type P = { x: number; y: number; vx: number; vy: number; r: number; c: string }

/** Campo de partículas leve: ondas de "maré" que reagem ao cursor. Canvas 2D, sem dependências. */
export default function ParticleField() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const cv = ref.current!
    const ctx = cv.getContext('2d')!
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0, h = 0, raf = 0, visible = true
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 }
    let ps: P[] = []
    const rm = reduced()

    const build = () => {
      const r = cv.getBoundingClientRect()
      w = r.width; h = r.height
      cv.width = w * dpr; cv.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.round(Math.min(150, Math.max(40, (w * h) / 11000)))
      ps = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.8 + 0.6,
        c: Math.random() < 0.18 ? '#ff5b2e' : Math.random() < 0.5 ? '#1fb5a8' : '#f2eee6',
      }))
    }

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h)
      mouse.x += (mouse.tx - mouse.x) * 0.12
      mouse.y += (mouse.ty - mouse.y) * 0.12
      const R = 150
      for (const p of ps) {
        // onda lenta + repulsão do cursor
        const wave = Math.sin(t * 0.0005 + p.x * 0.006) * 0.12
        p.x += p.vx; p.y += p.vy + wave
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy
        if (d2 < R * R) {
          const d = Math.sqrt(d2) || 1, f = (1 - d / R) * 2.4
          p.x += (dx / d) * f; p.y += (dy / d) * f
        }
        if (p.x < -10) p.x = w + 10; else if (p.x > w + 10) p.x = -10
        if (p.y < -10) p.y = h + 10; else if (p.y > h + 10) p.y = -10
      }
      ctx.lineWidth = 1
      for (let i = 0; i < ps.length; i++) {
        const a = ps[i]
        for (let j = i + 1; j < ps.length; j++) {
          const b = ps[j], dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy
          if (d2 < 105 * 105) {
            const near = Math.hypot(a.x - mouse.x, a.y - mouse.y) < 220
            ctx.globalAlpha = (1 - Math.sqrt(d2) / 105) * (near ? 0.5 : 0.14)
            ctx.strokeStyle = near ? '#ff5b2e' : '#f2eee6'
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
          }
        }
      }
      for (const p of ps) {
        ctx.globalAlpha = 0.75
        ctx.fillStyle = p.c
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.2832); ctx.fill()
      }
      ctx.globalAlpha = 1
    }
    const loop = (t: number) => { if (visible) draw(t); raf = requestAnimationFrame(loop) }

    build()
    if (!rm) gsap.from(cv, { opacity: 0, duration: 2, ease: 'power2.out' })
    if (rm) draw(0)
    else raf = requestAnimationFrame(loop)

    const mv = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect()
      mouse.tx = e.clientX - r.left; mouse.ty = e.clientY - r.top
    }
    const lv = () => { mouse.tx = mouse.ty = -9999 }
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    io.observe(cv)
    let rt: number
    const rs = () => { clearTimeout(rt); rt = window.setTimeout(() => { build(); if (rm) draw(0) }, 200) }
    window.addEventListener('pointermove', mv)
    document.documentElement.addEventListener('pointerleave', lv)
    window.addEventListener('resize', rs)
    return () => {
      cancelAnimationFrame(raf); io.disconnect()
      window.removeEventListener('pointermove', mv)
      document.documentElement.removeEventListener('pointerleave', lv)
      window.removeEventListener('resize', rs)
    }
  }, [])
  return <canvas ref={ref} aria-hidden="true" />
}
