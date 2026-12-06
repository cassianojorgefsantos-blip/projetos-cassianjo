import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import './styles.css'
import { Arrow, Cursor, Nav, reduced, useSite } from './shared'
import { CLINICA_URL, DEMO_BURGER_URL, INSTAGRAM, INSTAGRAM_HANDLE, LANDING_URL, WHATSAPP } from './data'

gsap.registerPlugin(SplitText)

type ShotT = { src?: string; alt: string; cap: string }
type Chapter = {
  title: string
  lead: string
  body?: string[]
  steps?: [string, string][]
  list?: [string, string][]
  shots?: ShotT[]
  three?: boolean
}
type CaseData = {
  name: [string, string]
  what: string
  stack: string
  url: string
  urlLabel: string
  soon?: boolean
  cover: ShotT
  chapters: Chapter[]
  tags: string[]
  ctaLabel: string
}

const Shot = ({ src, alt, cap }: ShotT) => (
  <figure>
    <div className="shot" data-parallax-wrap>
      {src ? (
        <img src={src} alt={alt} loading="lazy" decoding="async" width={1600} height={1000} />
      ) : (
        <div className="ph-big" role="img" aria-label={alt}><b>Orla Estética</b><span>No ar em breve</span></div>
      )}
    </div>
    <figcaption className="cap">{cap}</figcaption>
  </figure>
)

const CASES: Record<string, CaseData> = {
  'brasa-arretada': {
    name: ['Brasa', 'Arretada'],
    what: 'Cardápio online com pedido pelo WhatsApp, modelo para restaurantes e lanchonetes. Marca fictícia, feita como demonstração.',
    stack: 'TypeScript, Three.js, GSAP, Lenis, Vite',
    url: DEMO_BURGER_URL,
    urlLabel: 'burger.cassianjo.com.br',
    cover: { src: '/img/brasa-home.jpg', alt: 'Página inicial da Brasa Arretada, com o hambúrguer em 3D', cap: '' },
    tags: ['TypeScript', 'Three.js', 'GSAP', 'Lenis', 'Vite'],
    ctaLabel: 'Abrir a demo no ar',
    chapters: [
      {
        title: 'O problema do dono',
        lead: 'O cardápio vai em foto solta no WhatsApp e o pedido é anotado à mão.',
        body: [
          'Lanchonete pequena costuma mandar o cardápio como imagem. O cliente rola a conversa atrás do preço, esquece um item e o dono passa a noite digitando pedido, sujeito a erro. Foi assim que montei o problema: o dono precisa receber o pedido pronto, e o cliente precisa achar o que quer em poucos toques.',
        ],
        steps: [
          ['Quem usa:', 'o cliente no celular, vindo de um link no WhatsApp ou no Instagram.'],
          ['O que ele faz:', 'escolhe os itens, ajusta as quantidades e manda o pedido.'],
          ['O que o dono ganha:', 'uma mensagem organizada, com itens, valores e total.'],
        ],
      },
      {
        title: 'O que o site faz',
        lead: 'Do cardápio ao pedido, tudo em uma página.',
        steps: [
          ['Cardápio por categoria.', 'Burgers, combos, porções, bebidas e sobremesas, com filtro e preço à vista.'],
          ['Carrinho.', 'Soma o total na hora e guarda o pedido no próprio aparelho, então ele não se perde se a página recarregar.'],
          ['Pedido pelo WhatsApp.', 'Um botão abre a conversa com o dono já com a lista de itens e o total escritos.'],
          ['Monte o seu.', 'O cliente escolhe carne extra, adicionais e molho, vê o preço mudar e o hambúrguer se montar na tela.'],
          ['Aberto agora.', 'O site confere o horário de Recife e avisa se a casa está aberta ou fechada.'],
        ],
        shots: [
          { src: '/img/brasa-cardapio.jpg', alt: 'Cardápio da Brasa Arretada, com categorias e preços', cap: 'Cardápio com categorias' },
          { src: '/img/brasa-mobile.jpg', alt: 'Brasa Arretada no celular', cap: 'No celular, onde o pedido acontece' },
        ],
      },
      {
        title: 'Por trás das telas',
        lead: 'O hambúrguer em 3D é feito em código, sem modelo pronto.',
        body: ['O hambúrguer do topo é desenhado com Three.js a partir de formas simples e se monta conforme a rolagem, animada com GSAP e Lenis. Por ser procedural, o arquivo é leve e abre bem no celular. Quem prefere menos movimento tem a animação desligada (prefers-reduced-motion).'],
        list: [
          ['Three.js procedural', 'Pão, carne, queijo e molhos são formas geradas por código, sem arquivo 3D pesado.'],
          ['GSAP e Lenis', 'Rolagem suave, entrada dos itens e o hambúrguer que se monta ao rolar.'],
          ['Carrinho no aparelho', 'Os dados do pedido ficam no navegador do cliente. Não há banco nem login.'],
          ['Segurança', 'Política de conteúdo (CSP) sem script inline, cabeçalhos de segurança e sem formulário que envia dados a servidor.'],
          ['Fotos com crédito', 'As fotos vêm do Wikimedia Commons, com os créditos no rodapé do site.'],
          ['Troca fácil', 'Cardápio, preços, horário e número do WhatsApp ficam em um só arquivo de dados, o que facilita adaptar para outro cliente.'],
        ],
      },
      {
        title: 'Link',
        lead: 'No ar, para abrir no celular e fazer um pedido de teste.',
        body: ['É uma marca fictícia: serve de modelo para mostrar como ficaria o cardápio do seu restaurante ou lanchonete. Não há pedidos reais.'],
      },
    ],
  },
  'orla-estetica': {
    name: ['Orla', 'Estética'],
    what: 'Site de clínica de estética com procedimentos e pedido de agendamento, modelo para clínicas e salões. Marca fictícia, feita como demonstração.',
    stack: 'React, TypeScript, Vite',
    url: CLINICA_URL,
    urlLabel: 'clinica.cassianjo.com.br',
    soon: true,
    cover: { alt: 'Demo da Orla Estética, no ar em breve', cap: '' },
    tags: ['React', 'TypeScript', 'Vite'],
    ctaLabel: 'Abrir a demo',
    chapters: [
      {
        title: 'O problema do dono',
        lead: 'A cliente quer saber o que cada procedimento faz e quando tem horário.',
        body: ['Clínica e salão costumam explicar procedimento e combinar horário por mensagem, uma conversa de cada vez. A cliente fica sem saber quanto tempo leva, e o dono repete as mesmas respostas todo dia. O site precisa explicar com clareza e deixar o pedido de horário a um toque.'],
        steps: [
          ['Quem usa:', 'a cliente, quase sempre pelo celular.'],
          ['O que ela faz:', 'vê os procedimentos e pede um horário.'],
          ['O que o dono ganha:', 'menos conversa repetida e pedidos mais organizados.'],
        ],
      },
      {
        title: 'O que o site faz',
        lead: 'Procedimentos claros e um caminho curto até o agendamento.',
        steps: [
          ['Procedimentos.', 'Lista dos tratamentos com descrição simples.'],
          ['Pedido de agendamento.', 'A cliente escolhe o procedimento e manda o pedido de horário.'],
          ['Ação principal à vista.', 'O botão de agendar fica no topo, no menu e no fim da página.'],
        ],
        shots: [{ alt: 'Demo da Orla Estética, no ar em breve', cap: 'Print da demo entra assim que ela for ao ar' }],
      },
      {
        title: 'Por trás das telas',
        lead: 'Mesmo padrão de qualidade das outras demos.',
        list: [
          ['React e TypeScript', 'Componentes tipados, fáceis de adaptar para outra clínica.'],
          ['Pensado para o celular', 'Layout fluido e leve, para abrir bem pelo WhatsApp.'],
          ['Acessibilidade', 'Contraste, foco no teclado e movimento reduzido para quem prefere.'],
          ['Segurança', 'Política de conteúdo sem script inline e cabeçalhos de segurança.'],
        ],
      },
      {
        title: 'Link',
        lead: 'A demo está sendo finalizada e entra no ar em breve.',
        body: ['É uma marca fictícia, feita para mostrar como ficaria o site da sua clínica ou do seu salão.'],
      },
    ],
  },
}

function Case({ d }: { d: CaseData }) {
  useSite()
  useEffect(() => {
    if (reduced()) return
    const ctx = gsap.context(() => {
      const split = new SplitText('.case-hero h1 .l', { type: 'chars', mask: 'chars', aria: 'hidden' })
      gsap.timeline({ defaults: { ease: 'expo.out' } })
        .from(split.chars, { yPercent: 115, rotate: 5, duration: 1.3, stagger: 0.04 }, 0.1)
        .from('.case-hero .back, .case-hero .meta > div', { opacity: 0, y: 20, duration: 1, stagger: 0.08 }, 0.5)
        .from('.nav-in', { y: -70, opacity: 0, duration: 1.2 }, 0.2)
    })
    return () => ctx.revert()
  }, [])
  const nm = d.name.join(' ')
  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <Cursor />
      <Nav current="projetos" />
      <main>
        <section className="case-hero">
          <div className="wrap">
            <a className="back" href="/#projetos"><Arrow /> Todos os projetos</a>
            <h1 className="display" aria-label={nm}>
              <span className="l">{d.name[0]}</span>
              <span className="l">{d.name[1]}</span>
            </h1>
            <dl className="meta">
              <div><dt>O que é</dt><dd>{d.what}</dd></div>
              <div><dt>Feito por</dt><dd>Cassiano Jorge, do briefing ao site no ar</dd></div>
              <div><dt>Tecnologias</dt><dd>{d.stack}</dd></div>
              <div><dt>{d.soon ? 'Endereço' : 'No ar'}</dt><dd>{d.soon ? <>{d.urlLabel} (no ar em breve)</> : <a href={d.url} target="_blank" rel="noopener noreferrer">{d.urlLabel}</a>}</dd></div>
            </dl>
          </div>
        </section>

        <section className="case-cover">
          <div className="wrap">
            <div className="media" data-clip>
              {d.cover.src
                ? <img className="img1" src={d.cover.src} alt={d.cover.alt} width={1600} height={1000} />
                : <div className="ph" role="img" aria-label={d.cover.alt}><b>{nm}</b><span>No ar em breve</span></div>}
            </div>
          </div>
        </section>

        <div className="paper" id="conteudo">
          <div className="wrap">
            {d.chapters.map((c, i) => {
              const last = i === d.chapters.length - 1
              return (
                <article className="chap" data-reveal key={c.title}>
                  <div><div className="chap-n">{String(i + 1).padStart(2, '0')}</div><h2 className="display">{c.title}</h2></div>
                  <div className="chap-body">
                    <p className="lead">{c.lead}</p>
                    {c.body?.map((t) => <p key={t}>{t}</p>)}
                    {c.steps && (
                      <ol className="steps">
                        {c.steps.map(([b, t]) => <li key={b}><span><b>{b}</b> {t}</span></li>)}
                      </ol>
                    )}
                    {c.list && (
                      <ul className="sec-list">
                        {c.list.map(([h, t]) => <li key={h}><h3>{h}</h3><p>{t}</p></li>)}
                      </ul>
                    )}
                    {c.shots && (
                      <div className={'shot-grid' + (c.three ? ' three' : '')}>
                        {c.shots.map((s) => <Shot key={s.cap} {...s} />)}
                      </div>
                    )}
                    {last && (
                      <>
                        <div className="tags" style={{ color: 'var(--ink)' }}>
                          {d.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
                        </div>
                        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                          <a className="btn dark" data-magnetic href={d.url} target="_blank" rel="noopener noreferrer">{d.ctaLabel} <Arrow /></a>
                        </div>
                      </>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        </div>

        <section className="next sec-pad dark">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <h2 className="display">Quer um site assim?</h2>
            </div>
            <div className="cta-wrap" data-reveal>
              <a className="btn big" data-magnetic href={LANDING_URL} target="_blank" rel="noopener noreferrer">Monte seu orçamento <Arrow /></a>
              <a className="btn ghost big" data-magnetic href={WHATSAPP} target="_blank" rel="noopener noreferrer">Chamar no WhatsApp</a>
              <a className="btn ghost big" href="/#projetos">Outros projetos</a>
            </div>
            <footer className="foot">
              <span>© 2026 Cassiano Jorge, Recife-PE</span>
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Instagram {INSTAGRAM_HANDLE}</a>
              <a href="/">Início</a>
            </footer>
          </div>
        </section>
      </main>
    </>
  )
}

const slug = document.documentElement.dataset.case ?? ''
createRoot(document.getElementById('root')!).render(<StrictMode><Case d={CASES[slug]} /></StrictMode>)
