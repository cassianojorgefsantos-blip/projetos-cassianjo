import { StrictMode, Suspense, lazy, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { siJavascript, siTypescript, siReact, siNodedotjs, siPostgresql, siSqlite, siPython, siGit, siDocker, siUnity } from 'simple-icons'
import './styles.css'
import { Arrow, Cursor, Nav, reduced, useSite } from './shared'
import { EMAIL, GITHUB, INSTAGRAM, INSTAGRAM_HANDLE, LANDING_URL, LINKEDIN, WHATSAPP, WHATSAPP_TXT, projects, stack, type Project } from './data'

gsap.registerPlugin(SplitText)
const ParticleField = lazy(() => import('./ParticleField'))
function Idle({ children }: { children: React.ReactNode }) {
  const [on, setOn] = useState(false)
  useEffect(() => {
    const id = window.setTimeout(() => setOn(true), 700)
    return () => clearTimeout(id)
  }, [])
  return on ? <Suspense fallback={null}>{children}</Suspense> : null
}

const words = ['Sites', 'Agendamento online', 'Cardápios digitais', 'Painéis', 'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Recife, PE']

function Hero() {
  const root = useRef<HTMLElement>(null)
  useEffect(() => {
    if (reduced()) return
    const ctx = gsap.context(() => {
      const split = new SplitText('.hero h1 .l', { type: 'chars', mask: 'chars', aria: 'hidden' })
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.from(split.chars, { yPercent: 115, rotate: 6, duration: 1.4, stagger: 0.045 }, 0.1)
        .from('.hero-top .wrap > *', { opacity: 0, y: -12, duration: 1, stagger: 0.1 }, 0.5)
        .from('.hero-row', { opacity: 0, y: 40, duration: 1.2 }, 0.8)
        .from('.hero-row .btn', { opacity: 0, y: 24, duration: 1, stagger: 0.1 }, 1)
        .from('.marquee', { opacity: 0, duration: 1.2 }, 1.1)
        .from('.nav-in', { y: -70, opacity: 0, duration: 1.2 }, 0.3)
      // o nome se afasta suavemente ao rolar
      gsap.to('.hero h1', { yPercent: -12, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <section className="hero" ref={root} id="topo">
      <Idle><ParticleField /></Idle>
      <div className="hero-top">
        <div className="wrap">
          <span className="live"><i />Recife, Pernambuco</span>
          <span>Desenvolvedor web</span>
        </div>
      </div>
      <div className="wrap">
        <h1 className="display" aria-label="Cassiano Jorge">
          <span className="l">Cassiano</span>
          <span className="l l2">Jorge</span>
        </h1>
        <div className="hero-row">
          <p>
            Eu faço <em>sites e sistemas</em> para negócio pequeno, do Recife, com capricho de estúdio.
          </p>
          <div className="hero-cta">
            <a className="btn" data-magnetic href={LANDING_URL} target="_blank" rel="noopener noreferrer">Monte seu orçamento <Arrow /></a>
            <a className="btn ghost" data-magnetic href="#projetos">Ver projetos</a>
          </div>
        </div>
      </div>
      <div className="marquee" aria-hidden="true">
        <div className="marquee-t">
          {[...words, ...words].map((w, i) => <span key={i}>{w}</span>)}
        </div>
        <div className="marquee-t">
          {[...words, ...words].map((w, i) => <span key={i}>{w}</span>)}
        </div>
      </div>
    </section>
  )
}

function Media({ p }: { p: Project }) {
  const [failed, setFailed] = useState(!p.img)
  const link = p.href ? { href: p.href } : {}
  return (
    <a className={'media' + (p.scroll ? ' scroll' : '')} data-clip {...link} tabIndex={-1} aria-hidden="true"
      {...(p.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {failed ? (
        <div className="ph"><b>{p.title}</b><span>{p.badge ?? ''}</span></div>
      ) : (
        <>
          <img className="img1" src={p.img} alt="" loading="lazy" decoding="async" width={1600} height={p.scroll ? 2200 : 1000} onError={() => setFailed(true)} />
          {p.img2 && <img className="img2" src={p.img2} alt="" loading="lazy" decoding="async" width={1600} height={1000} />}
        </>
      )}
      {p.badge && !failed && <span className="badge">{p.badge}</span>}
    </a>
  )
}

function Card({ p, cls }: { p: Project; cls: string }) {
  const ext = p.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {}
  return (
    <article className={`card ${cls}${p.ext ? ' ext' : ''}`} data-reveal>
      <Media p={p} />
      <div className="card-copy">
        <div className="card-n">{p.n} <span>{p.kind}</span></div>
        <h3>{p.href ? <a href={p.href} {...ext}>{p.title}</a> : p.title}</h3>
        <dl>
          <div><dt>O problema</dt><dd>{p.problem}</dd></div>
          <div><dt>O que foi feito</dt><dd>{p.done}</dd></div>
        </dl>
        <ul className="tags" aria-label="Tecnologias">
          {p.stack.map((s) => <li className="tag" key={s}>{s}</li>)}
        </ul>
        {p.href && (
          <a className="link" href={p.href} {...ext} aria-label={`${p.hrefLabel}: ${p.title}`}>
            {p.hrefLabel} <Arrow />
          </a>
        )}
        {p.live && (
          <a className="link" href={p.live} target="_blank" rel="noopener noreferrer">
            {p.liveLabel} <Arrow />
          </a>
        )}
        {!p.href && p.badge && <span className="soon">{p.badge}</span>}
        {p.credit && <small className="credit">{p.credit}</small>}
      </div>
    </article>
  )
}

function Projects() {
  return (
    <section id="projetos" className="paper sec-pad">
      <div className="wrap">
        <div className="sec-head" data-reveal>
          <h2 className="display">Projetos em destaque</h2>
          <span className="count">11 trabalhos</span>
        </div>
        <div className="cards">
          <Card p={projects[0]} cls="wide" />
          <Card p={projects[1]} cls="wide rev" />
          <Card p={projects[2]} cls="wide" />
          <Card p={projects[3]} cls="wide rev" />
          <Card p={projects[4]} cls="wide" />
          <Card p={projects[5]} cls="wide rev" />
          <Card p={projects[6]} cls="wide" />
          {projects.slice(7).map((p) => <Card key={p.slug} p={p} cls="" />)}
        </div>
      </div>
    </section>
  )
}

const ICONS: Record<string, { path: string }> = { siJavascript, siTypescript, siReact, siNodedotjs, siPostgresql, siSqlite, siPython, siGit, siDocker, siUnity }

function Icon({ k, text }: { k: string; text?: string }) {
  if (text) return <div className="txt" aria-hidden="true">{text}</div>
  const icon = ICONS[k]
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon.path} /></svg>
  )
}

function About() {
  return (
    <section id="sobre" className="about sec-pad dark">
      <div className="wrap">
        <div className="sec-head" data-reveal>
          <h2 className="display">Sobre mim</h2>
          <span className="count">Recife, PE</span>
        </div>
        <div className="about-grid">
          <h3 className="display" style={{ fontSize: 'clamp(34px,5vw,84px)' }} data-reveal>
            Comecei fazendo <em>jogos</em>. Hoje faço o que o seu negócio precisa na <em>web</em>.
          </h3>
          <div className="about-text" data-reveal>
            <p>
              Sou técnico em Programação de Jogos Digitais pela ETE Cícero Dias, no Recife (2026). Em jogo a gente aprende
              a fazer o que se move ficar bonito e responder rápido ao toque. Levei isso para o site.
            </p>
            <p>
              Hoje eu cuido do trabalho inteiro: conversa, desenho, código, o site no ar e a segurança. Você fala comigo, não com uma fila.
            </p>
            <dl className="facts">
              <div><dt>Formação</dt><dd>Programação de Jogos Digitais, ETE Cícero Dias</dd><dd>Monitor, Programa Monitoria PE (2026)</dd></div>
              <div><dt>Mora em</dt><dd>Recife, Pernambuco</dd></div>
              <div><dt>Trabalho</dt><dd>Sites, sistemas e painéis</dd></div>
            </dl>
          </div>
        </div>
        <ul className="stack" aria-label="Tecnologias que eu uso" data-reveal>
          {stack.map((s) => (
            <li key={s.name}>
              <Icon k={s.key} text={'text' in s ? s.text : undefined} />
              <span>{s.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** 31/01/2027 23:59:59 em Recife. Depois disso a chamada some sozinha. */
const PROMO_FIM = Date.parse('2027-01-31T23:59:59.999-03:00')

function Offer() {
  return (
    <section className="offer sec-pad" id="oferta">
      <div className="wrap">
        <div className="sec-head" data-reveal>
          <h2 className="display">O que eu ofereço</h2>
          <span className="count">{Date.now() <= PROMO_FIM ? 'Promoção de Verão' : 'Preço de lançamento'}</span>
        </div>
        <div className="offer-grid">
          <ol data-reveal>
            <li>Landing page <small>uma página que vende</small></li>
            <li>Site institucional <small>o seu negócio na web</small></li>
            <li>Cardápio online <small>pedido pelo WhatsApp</small></li>
            <li>Site com agendamento <small>o cliente marca sozinho</small></li>
            <li>Reforma e manutenção <small>seu site de pé e rápido</small></li>
          </ol>
          <div className="offer-side" data-reveal>
            {Date.now() <= PROMO_FIM && (
              <a className="promo" href={`${LANDING_URL}/#orcamento`} target="_blank" rel="noopener noreferrer">
                Promoção de Verão nos sites até 31/01/2027 <Arrow />
              </a>
            )}
            <p>Quer um site assim? Escolha o tipo de site e os adicionais, veja o total e envie pelo WhatsApp.</p>
            <a className="btn dark" data-magnetic href={LANDING_URL} target="_blank" rel="noopener noreferrer">
              Quer um site assim? Monte seu orçamento <Arrow />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contato" className="contact sec-pad dark">
      <div className="wrap">
        <h2 className="display" data-reveal>
          Vamos <em>conversar?</em>
        </h2>
        <div className="contact-row">
          <div data-reveal>
            <p>Conte o que o seu negócio precisa. Respondo rápido e sem enrolação.</p>
            <div className="cta-wrap">
              <a className="btn big" data-magnetic href={LANDING_URL} target="_blank" rel="noopener noreferrer">
                Quer um site assim? Monte seu orçamento <Arrow />
              </a>
              <a className="btn ghost big" data-magnetic href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                Chamar no WhatsApp
              </a>
            </div>
          </div>
          <div className="channels" data-reveal>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer"><span>WhatsApp</span>{WHATSAPP_TXT}<Arrow /></a>
            {EMAIL && <a href={`mailto:${EMAIL}`}><span>E-mail</span>{EMAIL}<Arrow /></a>}
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer"><span>Instagram</span>{INSTAGRAM_HANDLE}<Arrow /></a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer"><span>LinkedIn</span>cassiano-jorge<Arrow /></a>
            <a href={GITHUB} target="_blank" rel="noopener noreferrer"><span>GitHub</span>cassianojorgefsantos-blip<Arrow /></a>
          </div>
        </div>
        <footer className="foot">
          <span>© 2026 Cassiano Jorge, Recife-PE</span>
          <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Instagram {INSTAGRAM_HANDLE}</a>
          <a href="#topo">Voltar ao topo</a>
        </footer>
      </div>
    </section>
  )
}

function App() {
  useSite()
  return (
    <>
      <a className="skip" href="#projetos">Pular para os projetos</a>
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Projects />
        <About />
        <Offer />
        <Contact />
      </main>
    </>
  )
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
