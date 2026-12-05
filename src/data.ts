export const LANDING_URL = 'https://ldpages.cassianjo.com.br'
export const DEMO_BURGER_URL = 'https://burger.cassianjo.com.br'
export const MARE_URL = 'https://barbearia-mare-alta.vercel.app'
export const WHATSAPP = 'https://wa.me/5581981399848'
export const WHATSAPP_TXT = '(81) 98139-9848'
// O e-mail de contato vem de VITE_CONTACT_EMAIL (arquivo .env, não versionado).
export const EMAIL: string = import.meta.env.VITE_CONTACT_EMAIL ?? ''
export const LINKEDIN = 'https://www.linkedin.com/in/cassiano-jorge/'
export const GITHUB = 'https://github.com/cassianojorgefsantos-blip'
export const SITE = 'https://projetos.cassianjo.com.br'

export type Project = {
  slug: string
  n: string
  title: string
  kind: string
  problem: string
  done: string
  stack: string[]
  img: string
  img2?: string
  scroll?: boolean
  alt: string
  href?: string
  hrefLabel?: string
  ext?: boolean
  note?: string
}

export const projects: Project[] = [
  {
    slug: 'barbearia-mare-alta',
    n: '01',
    title: 'Barbearia Maré Alta',
    kind: 'Site com agendamento online',
    problem:
      'Barbearia que marca horário por mensagem perde cliente e erra a agenda. Precisava de um jeito de o cliente escolher sozinho, sem dois marcados na mesma hora.',
    done:
      'Site completo com agendamento, área do cliente e painel do dono. O banco não deixa dois horários se sobreporem, nem com cliques ao mesmo tempo. Marca fictícia, projeto de portfólio.',
    stack: ['React', 'TypeScript', 'Vercel Functions', 'PostgreSQL', 'Zod'],
    img: '/img/mare-home.jpg',
    img2: '/img/mare-agendamento.jpg',
    alt: 'Página inicial do site da Barbearia Maré Alta, com cadeiras de barbeiro e o chamado para agendar horário',
    href: '/projetos/barbearia-mare-alta/',
    hrefLabel: 'Ver o caso completo',
  },
  {
    slug: 'hamburgueria',
    n: '02',
    title: 'Demo de hamburgueria',
    kind: 'Cardápio online com pedido pelo WhatsApp',
    problem:
      'Lanchonete que manda o cardápio em foto solta no WhatsApp. O cliente não acha preço, o dono anota pedido na mão.',
    done:
      'Cardápio com categorias, carrinho e o pedido já montado e enviado pelo WhatsApp do dono. Hero com um hambúrguer em 3D. Marca fictícia, feito como demonstração.',
    stack: ['TypeScript', 'Three.js', 'GSAP'],
    img: '/img/demo-burger.jpg',
    alt: 'Cardápio online da demo de hamburgueria',
    href: DEMO_BURGER_URL,
    hrefLabel: 'Abrir a demo',
    ext: true,
    note: 'Imagem em breve',
  },
  {
    slug: 'dashboard',
    n: '03',
    title: 'Dashboard de orçamento',
    kind: 'Simulador de preços para clientes',
    problem:
      'Cliente pede preço e a conversa vira uma ida e volta de mensagens. Faltava um lugar onde ele mesmo montasse o serviço e visse o valor.',
    done:
      'Painel em que o cliente marca o que precisa e o valor se atualiza na hora, com resumo pronto para enviar. Roda direto no navegador, sem login.',
    stack: ['React', 'TypeScript', 'Vite'],
    img: '/img/dash-long.jpg',
    scroll: true,
    alt: 'Painel de orçamento com serviços, opções e o valor total',
  },
  {
    slug: 'instagram',
    n: '04',
    title: 'Conteúdo para Instagram',
    kind: 'Fotos tratadas e Reels de carros',
    problem:
      'Revenda de carros com fotos de celular, sem padrão, e sem vídeo. O perfil não passava confiança.',
    done:
      'Tratamento das fotos, carrosséis com identidade fixa e Reels editados, sempre sem placa, quilometragem ou preço aparecendo.',
    stack: ['Edição de foto', 'Edição de vídeo', 'Carrossel', 'Reels'],
    img: '/img/insta-1.jpg',
    alt: 'Carrossel de carros para o Instagram de uma revenda',
    note: 'Imagens em breve',
  },
]

export const stack = [
  { name: 'JavaScript', key: 'siJavascript' },
  { name: 'TypeScript', key: 'siTypescript' },
  { name: 'React', key: 'siReact' },
  { name: 'React Native', key: 'siReact' },
  { name: 'Node.js', key: 'siNodedotjs' },
  { name: 'PostgreSQL', key: 'siPostgresql' },
  { name: 'SQLite', key: 'siSqlite' },
  { name: 'Python', key: 'siPython' },
  { name: 'Git', key: 'siGit' },
  { name: 'Docker', key: 'siDocker' },
  { name: 'AWS', key: '', text: 'aws' },
  { name: 'Unity (C#)', key: 'siUnity' },
] as const
