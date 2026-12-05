import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { WHATSAPP } from './data'


gsap.registerPlugin(ScrollTrigger)

export const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

export const Mono = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <path d="M27 22.5c-2.2-2-4.6-3-7.3-3C14.2 19.5 10 24.2 10 32s4.2 12.5 9.7 12.5c2.7 0 5.1-1 7.3-3" fill="none" stroke="#F2EEE6" strokeWidth="5" strokeLinecap="round" />
    <path d="M45 20v17.5c0 4-2 6.5-5.5 6.5-1.6 0-3-.5-4-1.3" fill="none" stroke="#FF5B2E" strokeWidth="5" strokeLinecap="round" />
    <circle cx="45" cy="13" r="3" fill="#1FB5A8" />
  </svg>
)

export function Nav({ current }: { current?: 'projetos' }) {
  return (
    <header className="nav">
      <div className="nav-in">
        <a className="logo" href="/" aria-label="Cassiano Jorge, início">
          <Mono />
          <span>Cassiano Jorge</span>
        </a>
        <nav aria-label="Principal">
          <ul>
            <li><a href="/#projetos" aria-current={current === 'projetos' ? 'page' : undefined}>Projetos</a></li>
            <li><a href="/#sobre">Sobre</a></li>
            <li><a href="/#contato">Contato</a></li>
          </ul>
        </nav>
        <a className="btn" data-magnetic href={WHATSAPP} target="_blank" rel="noopener noreferrer">
          WhatsApp
        </a>
      </div>
    </header>
  )
}

/** Rolagem suave (Lenis), âncoras, revelações, magnetismo e cursor. */
export function useSite() {
  useEffect(() => {
    document.documentElement.classList.add('js')
    const rm = reduced()
    let lenis: Lenis | null = null
    let tick: ((t: number) => void) | null = null

    if (!rm) {
      lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.95 })
      lenis.on('scroll', ScrollTrigger.update)
      tick = (t: number) => lenis!.raf(t * 1000)
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)
    }

    // âncoras internas
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"], a[href^="/#"]') as HTMLAnchorElement | null
      if (!a) return
      const u = new URL(a.href)
      if (u.pathname !== location.pathname || !u.hash) return
      const el = document.querySelector(u.hash) as HTMLElement | null
      if (!el) return
      e.preventDefault()
      if (lenis) lenis.scrollTo(el, { offset: -20, duration: 1.4 })
      else el.scrollIntoView()
      history.replaceState(null, '', u.hash)
    }
    document.addEventListener('click', onClick)

    // revelar na rolagem
    const ctx = gsap.context(() => {
      if (!rm) {
        ScrollTrigger.batch('[data-reveal]', {
          start: 'top 90%',
          once: true,
          onEnter: (els) =>
            gsap.to(els, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.09, overwrite: true }),
        })
        gsap.utils.toArray<HTMLElement>('[data-clip]').forEach((el) => {
          gsap.to(el, {
            clipPath: 'inset(0 0 0% 0 round 18px)', duration: 1.3, ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          })
          const img = el.querySelector('img.img1')
          if (img) gsap.fromTo(img, { scale: 1.18 }, { scale: 1, duration: 1.8, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
        })
        // paralaxe leve
        gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
          gsap.fromTo(el, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: el, scrub: true, start: 'top bottom', end: 'bottom top' } })
        })
      }
    })

    // botões magnéticos (só mouse)
    const cleanups: Array<() => void> = []
    const fine = window.matchMedia('(pointer: fine) and (hover: hover)').matches
    if (fine && !rm) {
      document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
        const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.5)' })
        const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.5)' })
        const mv = (e: PointerEvent) => {
          const r = el.getBoundingClientRect()
          xTo((e.clientX - (r.left + r.width / 2)) * 0.25)
          yTo((e.clientY - (r.top + r.height / 2)) * 0.35)
        }
        const lv = () => { xTo(0); yTo(0) }
        el.addEventListener('pointermove', mv)
        el.addEventListener('pointerleave', lv)
        cleanups.push(() => { el.removeEventListener('pointermove', mv); el.removeEventListener('pointerleave', lv) })
      })
    }

    const t = setTimeout(() => ScrollTrigger.refresh(), 600)
    return () => {
      clearTimeout(t)
      document.removeEventListener('click', onClick)
      cleanups.forEach((f) => f())
      ctx.revert()
      if (tick) gsap.ticker.remove(tick)
      lenis?.destroy()
    }
  }, [])
}

export function Cursor() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current!
    if (!window.matchMedia('(pointer: fine) and (hover: hover)').matches || reduced()) return
    document.body.classList.add('cursor-on')
    const x = gsap.quickTo(el, 'x', { duration: 0.28, ease: 'power3.out' })
    const y = gsap.quickTo(el, 'y', { duration: 0.28, ease: 'power3.out' })
    const mv = (e: PointerEvent) => { el.classList.add('on'); x(e.clientX); y(e.clientY) }
    const over = (e: PointerEvent) => {
      const t = e.target as HTMLElement
      el.classList.toggle('big', !!t.closest('.media'))
      el.classList.toggle('press', !!t.closest('a, button') && !t.closest('.media'))
    }
    const lv = () => el.classList.remove('on')
    window.addEventListener('pointermove', mv)
    window.addEventListener('pointerover', over)
    document.documentElement.addEventListener('pointerleave', lv)
    return () => {
      document.body.classList.remove('cursor-on')
      window.removeEventListener('pointermove', mv)
      window.removeEventListener('pointerover', over)
      document.documentElement.removeEventListener('pointerleave', lv)
    }
  }, [])
  return <div ref={ref} className="cursor" aria-hidden="true" />
}
