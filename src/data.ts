export const LANDING_URL = 'https://ldpages.cassianjo.com.br'
export const DEMO_BURGER_URL = 'https://burger.cassianjo.com.br'
export const CLINICA_URL = 'https://clinica.cassianjo.com.br'
export const MODA_URL = 'https://moda.cassianjo.com.br'
export const PET_URL = 'https://pet.cassianjo.com.br'
export const ACADEMIA_URL = 'https://academia.cassianjo.com.br'
export const INFOSENIOR_URL = 'https://infosenior.cassianjo.com.br'
export const EMPAREDADA_URL = 'https://pigame5.itch.io/emparedada'
export const INSTAGRAM = 'https://www.instagram.com/cassianjo.dev/'
export const INSTAGRAM_HANDLE = '@cassianjo.dev'
export const MARE_URL = 'https://barbearia.cassianjo.com.br'
export const WHATSAPP = 'https://wa.me/5581995017137'
export const WHATSAPP_TXT = '(81) 99501-7137'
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
  img?: string
  img2?: string
  scroll?: boolean
  alt: string
  href?: string
  hrefLabel?: string
  ext?: boolean
  live?: string
  liveLabel?: string
  badge?: string
  credit?: string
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
    live: MARE_URL,
    liveLabel: 'Abrir o site no ar',
  },
  {
    slug: 'brasa-arretada',
    n: '02',
    title: 'Brasa Arretada',
    kind: 'Demo para restaurantes e lanchonetes',
    problem:
      'Lanchonete que manda o cardápio em foto solta no WhatsApp. O cliente não acha preço, o dono anota pedido na mão.',
    done:
      'Cardápio com categorias, carrinho e o pedido já montado e enviado pelo WhatsApp do dono. Tem "monte o seu" e um hambúrguer em 3D que se monta com a rolagem. Marca fictícia, modelo de venda.',
    stack: ['TypeScript', 'Three.js', 'GSAP', 'Vite'],
    img: '/img/brasa-home.jpg',
    img2: '/img/brasa-cardapio.jpg',
    alt: 'Site da Brasa Arretada, demo de hamburgueria, com o hambúrguer em 3D no topo da página',
    href: '/projetos/brasa-arretada/',
    hrefLabel: 'Ver o caso completo',
    live: DEMO_BURGER_URL,
    liveLabel: 'Abrir a demo no ar',
  },
  {
    slug: 'orla-estetica',
    n: '03',
    title: 'Orla Estética',
    kind: 'Demo para clínicas e salões',
    problem:
      'Clínica que combina procedimento e horário por mensagem. A cliente não sabe o que cada tratamento faz nem quanto tempo leva.',
    done:
      'Site com 18 procedimentos de exemplo, filtro por área e duração, e a mensagem de avaliação montada para o WhatsApp. Marca fictícia, modelo de venda para clínicas e salões.',
    stack: ['TypeScript', 'GSAP', 'Lenis', 'Vite'],
    img: '/img/orla-home.jpg',
    img2: '/img/orla-avaliacao.jpg',
    alt: 'Site da Orla Estética, demo de clínica de estética, com a lista de procedimentos e a montagem da mensagem de avaliação',
    href: '/projetos/orla-estetica/',
    hrefLabel: 'Ver o caso completo',
    live: CLINICA_URL,
    liveLabel: 'Abrir a demo',
  },
  {
    slug: 'alinhavo',
    n: '04',
    title: 'Alinhavo',
    kind: 'Demo para lojas de roupa e boutiques',
    problem:
      'Loja de roupa que vende só pelo Instagram e pelo WhatsApp. A cliente pergunta tamanho e cor peça por peça, e o pedido chega solto, sem lista.',
    done:
      'Abre num provador em 3D: ao rolar, a cortina de veludo se abre e mostra uma arara que gira com as peças. Depois vêm o catálogo com filtros, a calculadora "Descubra seu tamanho", o lookbook e uma sacola que manda o pedido pronto pelo WhatsApp. Marca fictícia, modelo de venda.',
    stack: ['TypeScript', 'Three.js', 'GSAP', 'Lenis', 'Vite', 'Vercel'],
    img: '/img/alinhavo-home.webp',
    img2: '/img/alinhavo-lookbook.webp',
    alt: 'Site da Alinhavo, demo de loja de roupas: a cortina de veludo verde aberta e a arara de latão em 3D com as peças e as etiquetas de atalho',
    href: '/projetos/alinhavo/',
    hrefLabel: 'Ver o caso completo',
    live: MODA_URL,
    liveLabel: 'Abrir a demo',
  },
  {
    slug: 'cobogo',
    n: '05',
    title: 'Cobogó',
    kind: 'Demo para pet shops e clínicas veterinárias',
    problem:
      'Pet shop que responde o dia inteiro quanto custa o banho e quanto demora. O tutor espera a resposta, e quem tem urgência não acha o caminho.',
    done:
      'Abre com um cachorro correndo atrás da bola. O tutor escolhe porte e serviço, e uma parede de blocos acende mostrando o tempo e o preço do banho. Consulta, vacina, ração e urgência também viram mensagem pronta para o WhatsApp. Marca fictícia, modelo de venda.',
    stack: ['TypeScript', 'Canvas', 'CSS', 'Vite', 'Vercel'],
    img: '/img/cobogo-home.webp',
    img2: '/img/cobogo-preco.webp',
    alt: 'Site do Cobogó, demo de pet shop e veterinária: um cachorro e um gato em janelas arqueadas sobre um muro de cobogó azul e amarelo',
    href: '/projetos/cobogo/',
    hrefLabel: 'Ver o caso completo',
    live: PET_URL,
    liveLabel: 'Abrir a demo',
  },
  {
    slug: 'brutalter',
    n: '06',
    title: 'Brutalter',
    kind: 'Demo para academias e estúdios de treino',
    problem:
      'Academia que responde por mensagem, o dia todo, que horas tem aula e quanto custa. Quem nunca treinou nem chega a perguntar.',
    done:
      'Abre com um halter de 40 kg quebrando um espelho. A pessoa responde quatro perguntas, ganha um apelido, uma semana de aulas e uma carteirinha para baixar. Grade com o que tem agora, salas, planos e a mensagem de aula teste pronta para copiar. Marca fictícia, modelo de venda.',
    stack: ['TypeScript', 'Three.js', 'WebGL', 'Lenis', 'Vite', 'Vercel'],
    img: '/img/brutalter-home.webp',
    img2: '/img/brutalter-travessia.webp',
    alt: 'Site do Brutalter, demo de academia: um espelho divide um homem largado na mesa do escritório, em cinza, e outro pronto para levantar a barra, em vermelho',
    href: '/projetos/brutalter/',
    hrefLabel: 'Ver o caso completo',
    live: ACADEMIA_URL,
    liveLabel: 'Abrir a demo',
  },
  {
    slug: 'landing-de-vendas',
    n: '07',
    title: 'Landing de vendas',
    kind: 'O site que vende sites',
    problem:
      'Todo cliente pergunta "quanto custa?" e a conversa vira ida e volta de mensagens. Faltava um lugar onde ele mesmo montasse o pedido.',
    done:
      'Página com os serviços, os modelos no ar e um simulador de orçamento: o cliente escolhe o tipo de site e os adicionais, vê o total e a entrada, e envia tudo pelo WhatsApp já preenchido.',
    stack: ['TypeScript', 'GSAP', 'Lenis', 'Vite'],
    img: '/img/landing-home.jpg',
    img2: '/img/landing-simulador.jpg',
    alt: 'Landing de vendas do Cassiano Jorge, com o simulador de orçamento',
    href: LANDING_URL,
    hrefLabel: 'Abrir a landing e montar um orçamento',
    ext: true,
  },
  {
    slug: 'dashboard',
    n: '08',
    title: 'Dashboard de orçamento',
    kind: 'Planilhas e dashboards',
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
    slug: 'infosenior',
    n: '09',
    title: 'InfoSênior',
    kind: 'Portal para idosos, feito em 5 dias',
    problem:
      'Muito idoso se perde na internet: notícia, entretenimento, documento e saúde ficam em lugares diferentes e cheios de coisa na tela.',
    done:
      'Portal simples e legível, com notícias, entretenimento, documentos e saúde num lugar só. Projeto do bootcamp da CESAR School, feito em 5 dias.',
    stack: ['Python', 'Flask', 'HTML e CSS', 'Trabalho em equipe'],
    img: '/img/infosenior.jpg',
    alt: 'Portal InfoSênior para idosos, com notícias, entretenimento, documentos e saúde',
    ...(INFOSENIOR_URL ? { href: INFOSENIOR_URL, hrefLabel: 'Abrir o portal', ext: true } : { badge: 'Em breve' }),
  },
  {
    slug: 'emparedada',
    n: '10',
    title: 'Emparedada',
    kind: 'Jogo 3D de terror em Unity',
    problem:
      'Projeto de curso: um jogo completo feito em equipe, com menu, regras de vitória e derrota e créditos.',
    done:
      'Jogo 3D em Unity feito com o time PIGAME5. Desenvolvi todo o código e as mecânicas do jogo.',
    stack: ['Unity', 'C#', 'Trabalho em equipe'],
    img: '/img/emp-menu.jpg',
    img2: '/img/emp-final.jpg',
    alt: 'Tela de menu do jogo Emparedada: casa escura, título em vermelho e as opções Jogar, Créditos e Sair',
    href: EMPAREDADA_URL,
    hrefLabel: 'Jogar no itch.io',
    ext: true,
    credit: 'Imagens: página do jogo no itch.io. Jogo do time PIGAME5.',
  },
  {
    slug: 'instagram',
    n: '11',
    title: 'Conteúdo para Instagram',
    kind: 'Fotos tratadas e Reels de carros',
    problem:
      'Revenda de carros da família que anunciava com fotos soltas de celular, sem padrão visual e sem vídeo.',
    done:
      'Tratamento das fotos, carrosséis com identidade fixa e Reels editados, sempre sem placa, quilometragem ou preço aparecendo.',
    stack: ['Edição de foto', 'Edição de vídeo', 'Carrossel', 'Reels'],
    img: '/img/insta-1.jpg',
    img2: '/img/insta-2.jpg',
    alt: 'Fotos de um carro tratadas para um carrossel de Instagram, sem placa, quilometragem ou preço',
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
