import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import './styles.css'
import { Arrow, Cursor, Nav, reduced, useSite } from './shared'
import { INSTAGRAM, INSTAGRAM_HANDLE, LANDING_URL, MARE_URL, WHATSAPP } from './data'

gsap.registerPlugin(SplitText)

const Shot = ({ src, alt, cap }: { src: string; alt: string; cap?: string }) => (
  <figure>
    <div className="shot" data-parallax-wrap><img src={src} alt={alt} loading="lazy" decoding="async" width={1600} height={1000} /></div>
    {cap && <figcaption className="cap">{cap}</figcaption>}
  </figure>
)

function Case() {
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

  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <Cursor />
      <Nav current="projetos" />
      <main>
        <section className="case-hero">
          <div className="wrap">
            <a className="back" href="/#projetos"><Arrow /> Todos os projetos</a>
            <h1 className="display" aria-label="Barbearia Maré Alta">
              <span className="l">Barbearia</span>
              <span className="l">Maré Alta</span>
            </h1>
            <dl className="meta">
              <div><dt>O que é</dt><dd>Site com agendamento online, área do cliente e painel do dono. Marca fictícia, feita para portfólio.</dd></div>
              <div><dt>Feito por</dt><dd>Cassiano Jorge, do briefing ao site no ar</dd></div>
              <div><dt>Tecnologias</dt><dd>React, TypeScript, Vercel Functions, PostgreSQL (Neon), Zod</dd></div>
              <div><dt>No ar</dt><dd><a href={MARE_URL} target="_blank" rel="noopener noreferrer">barbearia.cassianjo.com.br</a></dd></div>
            </dl>
          </div>
        </section>

        <section className="case-cover">
          <div className="wrap">
            <div className="media" data-clip>
              <img className="img1" src="/img/mare-home.jpg" alt="Página inicial da Barbearia Maré Alta: três cadeiras de barbeiro, título e botão para agendar horário" width={1600} height={1000} />
            </div>
          </div>
        </section>

        <div className="paper" id="conteudo">
          <div className="wrap">
            <article className="chap" data-reveal>
              <div><div className="chap-n">01</div><h2 className="display">Briefing</h2></div>
              <div className="chap-body">
                <p className="lead">Barbearia pequena, agenda no papel e no WhatsApp, horário marcado em dobro.</p>
                <p>Montei o problema como se o dono tivesse me procurado: o cliente quer marcar sem esperar resposta, e o dono quer abrir o dia sabendo quem vem e a que horas. O site precisava ter uma ação principal clara, <b>Agendar horário</b>, repetida no menu, no topo e no fim.</p>
                <ol className="steps">
                  <li><span><b>Quem usa:</b> o cliente no celular, quase sempre vindo de um link no WhatsApp.</span></li>
                  <li><span><b>O que ele faz:</b> escolhe serviço, barbeiro, dia e hora, e recebe um código.</span></li>
                  <li><span><b>O que o dono faz:</b> entra no painel, vê a agenda do dia e da semana, conclui ou cancela.</span></li>
                </ol>
              </div>
            </article>

            <article className="chap" data-reveal>
              <div><div className="chap-n">02</div><h2 className="display">Design</h2></div>
              <div className="chap-body">
                <p className="lead">Escuro, quente e com cara de barbearia de verdade.</p>
                <p>Fotografia grande, um título em serifa que lembra letreiro antigo, e o laranja queimado só no que é ação. Preços e planos ficam à vista na primeira rolagem, sem esconder nada atrás de menu. Cuidei também do contraste, do foco no teclado e do movimento reduzido para quem prefere.</p>
                <div className="shot-grid">
                  <Shot src="/img/mare-servicos.jpg" alt="Lista de serviços e preços da Barbearia Maré Alta" cap="Serviços e preços à vista" />
                  <Shot src="/img/mare-planos.jpg" alt="Planos mensais da Barbearia Maré Alta" cap="Planos mensais" />
                </div>
              </div>
            </article>

            <article className="chap" data-reveal>
              <div><div className="chap-n">03</div><h2 className="display">Agendamento</h2></div>
              <div className="chap-body">
                <p className="lead">Quatro escolhas e pronto. Sem cadastro para marcar.</p>
                <ol className="steps">
                  <li><span><b>Serviço e barbeiro.</b> A duração do serviço define quanto tempo da agenda ele ocupa.</span></li>
                  <li><span><b>Dia.</b> Só o mês corrente, nos dias em que a barbearia abre.</span></li>
                  <li><span><b>Hora livre.</b> Só aparecem horários realmente vagos, calculados no servidor.</span></li>
                  <li><span><b>Código e link de cancelamento.</b> O cliente vê e cancela os horários em "Meus horários".</span></li>
                </ol>
                <div className="shot-grid">
                  <Shot src="/img/mare-agendamento.jpg" alt="Tela de agendamento com serviço, barbeiro, dia e horários livres" cap="Tela de agendamento" />
                  <Shot src="/img/mare-mobile.jpg" alt="Site da Barbearia Maré Alta no celular" cap="No celular, onde a maioria vai marcar" />
                </div>
                <p>Dois clientes podem clicar no mesmo horário ao mesmo tempo. Quem decide quem fica não é a tela: é o banco de dados, que recusa a segunda reserva.</p>
              </div>
            </article>

            <article className="chap" data-reveal>
              <div><div className="chap-n">04</div><h2 className="display">Segurança</h2></div>
              <div className="chap-body">
                <p className="lead">O formulário é a porta de entrada. Então a porta tem tranca.</p>
                <ul className="sec-list">
                  <li><h3>Validação com Zod</h3><p>Toda entrada é conferida no servidor antes de tocar no banco. Consultas sempre parametrizadas.</p></li>
                  <li><h3>Rate limit e honeypot</h3><p>Limite de requisições por IP e um campo-armadilha que só robô preenche. Corpo da requisição limitado a 10 KB.</p></li>
                  <li><h3>Senha com argon2id</h3><p>O painel do dono usa login com hash <code>argon2id</code> e sessão em cookie <code>HttpOnly</code>.</p></li>
                  <li><h3>CSP e cabeçalhos</h3><p>Política de conteúdo sem script inline, HSTS, <code>frame-ancestors 'none'</code> e checagem de origem em todo envio.</p></li>
                  <li><h3>Regra no banco</h3><p>Uma restrição <code>EXCLUDE</code> impede horários sobrepostos do mesmo barbeiro, mesmo com cliques simultâneos.</p></li>
                  <li><h3>Token só em hash</h3><p>O link de cancelamento é guardado apenas como hash. Quem ler o banco não consegue usá-lo.</p></li>
                </ul>
              </div>
            </article>

            <article className="chap" data-reveal>
              <div><div className="chap-n">05</div><h2 className="display">Resultado</h2></div>
              <div className="chap-body">
                <p className="lead">Um sistema completo, no ar, com cliente, dono e banco de verdade.</p>
                <p>O site atende ao cliente, que agenda e cancela sozinho, e ao dono, que enxerga o dia inteiro no painel. É uma marca fictícia: serve para mostrar como eu entrego um projeto de ponta a ponta, do desenho à segurança. As fotos são de Wikimedia Commons, com crédito na página do projeto.</p>
                <div className="tags" style={{ color: 'var(--ink)' }}>
                  {['React', 'TypeScript', 'Vercel Functions', 'PostgreSQL (Neon)', 'Zod', 'argon2id'].map((t) => <span className="tag" key={t}>{t}</span>)}
                </div>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <a className="btn dark" data-magnetic href={MARE_URL} target="_blank" rel="noopener noreferrer">Abrir o site no ar <Arrow /></a>
                </div>
              </div>
            </article>

            <article className="chap" data-reveal>
              <div><div className="chap-n">06</div><h2 className="display">Prints</h2></div>
              <div className="chap-body">
                <div className="shot-grid three">
                  <Shot src="/img/mare-galeria.jpg" alt="Galeria de fotos da barbearia" cap="Galeria" />
                  <Shot src="/img/mare-meus-horarios.jpg" alt="Área do cliente com os horários marcados" cap="Meus horários" />
                  <Shot src="/img/mare-home.jpg" alt="Página inicial" cap="Página inicial" />
                </div>
              </div>
            </article>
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

createRoot(document.getElementById('root')!).render(<StrictMode><Case /></StrictMode>)
