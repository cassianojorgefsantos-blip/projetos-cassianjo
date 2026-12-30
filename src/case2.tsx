import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import './styles.css'
import { Arrow, Cursor, Nav, reduced, useSite } from './shared'
import { CLINICA_URL, DEMO_BURGER_URL, MODA_URL, PET_URL, ACADEMIA_URL, INSTAGRAM, INSTAGRAM_HANDLE, LANDING_URL, WHATSAPP } from './data'

gsap.registerPlugin(SplitText)

type ShotT = { src: string; alt: string; cap: string }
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
  cover: ShotT
  chapters: Chapter[]
  tags: string[]
  ctaLabel: string
}

const Shot = ({ src, alt, cap }: ShotT) => (
  <figure>
    <div className="shot" data-parallax-wrap>
      <img src={src} alt={alt} loading="lazy" decoding="async" width={1600} height={1000} />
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
    what: 'Site de clínica de estética com procedimentos filtráveis e mensagem de avaliação pronta para o WhatsApp, modelo para clínicas e salões. Marca fictícia, feita como demonstração.',
    stack: 'TypeScript, GSAP, Lenis, Vite',
    url: CLINICA_URL,
    urlLabel: 'clinica.cassianjo.com.br',
    cover: { src: '/img/orla-home.jpg', alt: 'Página inicial da Orla Estética: título "Cuidado com a pele e o corpo, no ritmo da orla" e foto de uma sala de atendimento', cap: '' },
    tags: ['TypeScript', 'GSAP', 'Lenis', 'Vite'],
    ctaLabel: 'Abrir a demo no ar',
    chapters: [
      {
        title: 'O problema do dono',
        lead: 'A cliente quer saber o que cada procedimento é e quanto tempo leva, antes de marcar.',
        body: ['Clínica e salão costumam explicar procedimento e combinar horário por mensagem, uma conversa de cada vez. A cliente fica sem saber a duração e a faixa de valor, e a recepção repete as mesmas respostas todo dia. Em estética ainda há um cuidado a mais: nada de prometer resultado nem mostrar antes e depois. O site precisa informar com clareza e deixar o primeiro contato pronto.'],
        steps: [
          ['Quem usa:', 'a cliente, quase sempre pelo celular.'],
          ['O que ela faz:', 'olha os procedimentos, escolhe os que interessam e pede uma avaliação.'],
          ['O que a clínica ganha:', 'uma mensagem organizada, com procedimentos, dia e período de preferência.'],
        ],
      },
      {
        title: 'O que o site faz',
        lead: 'Da lista de procedimentos à mensagem pronta, sem cadastro.',
        steps: [
          ['18 procedimentos de exemplo.', 'Faciais, corporais, depilação a laser e bem-estar, cada um com descrição, duração e "a partir de" (valores de exemplo, marcados como tal).'],
          ['Filtro por área e por duração.', 'A cliente reduz a lista por categoria e por tempo, e o contador atualiza.'],
          ['Monte sua avaliação.', 'Ela inclui procedimentos, escolhe o dia e o período, informa o nome se quiser, e o site escreve a mensagem, com prévia.'],
          ['WhatsApp ou copiar.', 'Um botão abre o WhatsApp com o texto pronto; outro copia a mensagem. Na demo o número é fictício.'],
          ['Aberto agora.', 'O site confere o horário no fuso de Recife e informa se a clínica está aberta ou fechada.'],
          ['Equipe só por funções.', 'A página mostra funções (biomédica esteta, fisioterapeuta dermatofuncional, esteticista, recepção), sem nomes nem fotos de pessoas.'],
        ],
        shots: [
          { src: '/img/orla-procedimentos.jpg', alt: 'Lista de procedimentos da Orla Estética com filtros por área e duração', cap: 'Procedimentos com filtro' },
          { src: '/img/orla-mobile.jpg', alt: 'Orla Estética no celular', cap: 'No celular' },
        ],
      },
      {
        title: 'Por trás das telas',
        lead: 'A mensagem é montada no navegador, e o texto é cuidadoso.',
        shots: [{ src: '/img/orla-avaliacao.jpg', alt: 'Seção Monte sua avaliação com procedimentos marcados, dia, período e a prévia da mensagem do WhatsApp', cap: 'Monte sua avaliação, com a prévia da mensagem' }],
        list: [
          ['Mensagem no navegador', 'Procedimentos, dia e período viram texto e link do WhatsApp no próprio aparelho. Não há banco, login nem envio a servidor.'],
          ['Aviso de demonstração', 'O site diz que os valores são exemplos e que nenhuma mensagem chega a uma clínica real.'],
          ['Sem antes e depois', 'Nenhum resultado é prometido antes da avaliação, e o texto diz que resultados variam de pessoa para pessoa.'],
          ['GSAP e Lenis', 'Entrada do título, revelação na rolagem e rolagem suave, com o movimento desligado para quem prefere menos.'],
          ['Mapa sob controle', 'O mapa de Boa Viagem é um incorporado do OpenStreetMap, liberado na política de conteúdo (CSP) só para esse endereço.'],
          ['Fotos com crédito', 'As fotos de banco livre têm crédito no rodapé, com licença e link.'],
        ],
      },
      {
        title: 'Link',
        lead: 'No ar, para abrir no celular e montar uma avaliação de teste.',
        body: ['É uma marca fictícia: serve de modelo para mostrar como ficaria o site da sua clínica ou do seu salão. Não há atendimento nem mensagens reais.'],
      },
    ],
  },
  alinhavo: {
    name: ['Alinhavo', 'Moda'],
    what: 'Site de loja de roupas com catálogo, calculadora de tamanho e sacola que envia o pedido pronto pelo WhatsApp, modelo para lojas de roupa e boutiques. Marca fictícia, feita como demonstração.',
    stack: 'TypeScript, Three.js, GSAP, Lenis, Vite, Vercel',
    url: MODA_URL,
    urlLabel: 'moda.cassianjo.com.br',
    cover: { src: '/img/alinhavo-home.webp', alt: 'Página inicial da Alinhavo: a cortina de veludo verde aberta, a arara de latão em 3D com as peças e quatro etiquetas de atalho', cap: '' },
    tags: ['TypeScript', 'Three.js', 'GSAP', 'Lenis', 'Vite', 'Vercel'],
    ctaLabel: 'Abrir a demo no ar',
    chapters: [
      {
        title: 'O problema do dono',
        lead: 'A cliente quer saber se tem o tamanho e a cor, e o pedido chega sem lista.',
        body: ['Loja de roupa pequena costuma vender só pelo Instagram e pelo WhatsApp. A cliente pergunta tamanho e cor de cada peça, a dona responde uma a uma, e o pedido chega em mensagens soltas. Na hora de separar a peça, falta o tamanho, a cor ou a forma de receber. O site precisa mostrar o que existe, ajudar a escolher o tamanho e entregar o pedido organizado.'],
        steps: [
          ['Quem usa:', 'a cliente, quase sempre pelo celular, vindo do Instagram.'],
          ['O que ela faz:', 'filtra as peças, escolhe cor e tamanho e monta a sacola.'],
          ['O que a loja ganha:', 'uma mensagem com as peças, tamanhos, cores, quantidades, total e a forma de receber.'],
        ],
      },
      {
        title: 'O que o site faz',
        lead: 'Do catálogo ao pedido pronto, sem cadastro.',
        steps: [
          ['Catálogo com filtros.', '16 peças de exemplo, com filtro por categoria, tamanho, cor e faixa de preço, e ordem por novidades ou preço. No celular, os filtros ficam numa gaveta que sobe de baixo.'],
          ['Vista rápida.', 'Fotos, escolha de cor e tamanho, com os tamanhos esgotados riscados.'],
          ['Descubra seu tamanho.', 'A cliente escolhe feminino ou masculino, digita as medidas em centímetros e recebe o tamanho sugerido, com a explicação e a tabela de referência à vista. O resultado fica guardado e já vem marcado na vista rápida.'],
          ['Sacola.', 'Quantidade, remover, total e escolha entre retirar na loja e entrega. Fica guardada no aparelho.'],
          ['Pedir pelo WhatsApp.', 'Um botão abre a conversa com a lista pronta, com tamanho, cor, quantidade, preço e total. Na demo o número é fictício.'],
        ],
        shots: [
          { src: '/img/alinhavo-calculadora.webp', alt: 'Seção Descubra seu tamanho sobre fundo verde veludo, com as medidas de busto, cintura e quadril, o tamanho M sugerido e a tabela de referência', cap: 'Descubra seu tamanho, com a explicação do resultado' },
          { src: '/img/alinhavo-sacola.webp', alt: 'Sacola da Alinhavo no celular, com duas peças, a escolha entre retirar na loja e entrega, o total e o botão Pedir pelo WhatsApp', cap: 'A sacola no celular' },
        ],
      },
      {
        title: 'O provador em 3D',
        lead: 'A página abre numa cortina de veludo que se abre ao rolar e revela uma arara que gira.',
        body: ['O topo do site é um provador. A cortina verde está fechada, com a marca e o título por cima. Conforme a pessoa rola, as duas metades se franzem para os lados e aparece uma arara de latão com cabides que seguram as peças da loja. A arara gira com a rolagem, e quatro etiquetas de papel, penduradas por um fio de giz, levam às seções do site.'],
        shots: [
          { src: '/img/alinhavo-provador.webp', alt: 'Início da Alinhavo com a cortina de veludo verde fechada, a marca bordada em giz e o título "Entre e prove."', cap: 'A cortina fechada, antes de rolar' },
        ],
        list: [
          ['Cortina em shader', 'As dobras do veludo são feitas deslocando os vértices de um plano dentro de um shader. A luz muda nas dobras e as duas metades se comprimem para as laterais conforme o progresso da rolagem.'],
          ['Arara em Three.js', 'Cabides, aro e peças são montados em código, com as fotos do catálogo como cartões. Nenhum arquivo 3D é baixado.'],
          ['Carregada depois do primeiro paint', 'O título e a cortina fechada são HTML e CSS e aparecem primeiro. O Three.js só é importado depois que a página já desenhou.'],
          ['Etiquetas em HTML', 'As etiquetas ficam sobre o canvas, seguem os cabides e são links comuns. Funcionam com teclado e leitor de tela e rolam até a seção.'],
          ['Versão leve', 'Em aparelho fraco ou sem WebGL, a cortina abre em CSS e entra uma imagem da arara no lugar da cena. Com prefers-reduced-motion não há animação: o provador já aparece aberto.'],
          ['No celular', 'A cena usa resolução menor, limita a taxa de quadros e para de desenhar quando o hero sai da tela.'],
        ],
      },
      {
        title: 'A identidade',
        lead: 'A logo vem da costura: um fio de giz que passa pelas letras e termina numa agulha.',
        body: ['A primeira versão tinha só o nome escrito, em azul e branco. A nova identidade é de ateliê: linho, carvão, verde veludo e o amarelo do giz de alfaiate. O pespontado em giz aparece na logo, nos divisores entre seções, nas etiquetas e nos botões. Os títulos usam a serifa Bodoni Moda, e o texto continua em Work Sans, tudo hospedado no próprio site.'],
        list: [
          ['Logo com costura', 'O fio tracejado entra pela esquerda, costura por baixo das letras e termina numa agulha. O pingo do "i" é a cabeça de um alfinete. Ela é um SVG, e o fio se desenha uma vez quando a página carrega.'],
          ['Cores por função', 'A calculadora é em veludo, o lookbook em carvão e o restante em linho, com o giz como destaque sobre os fundos escuros.'],
        ],
      },
      {
        title: 'Por trás das telas',
        lead: 'O lookbook anda para o lado, e cada look vira pedido.',
        shots: [
          { src: '/img/alinhavo-lookbook.webp', alt: 'Lookbook da Alinhavo em fundo carvão, com a rolagem horizontal, o look 03 com três peças e o botão Comprar o look', cap: 'Lookbook com "Comprar o look"' },
          { src: '/img/alinhavo-mobile.webp', alt: 'Alinhavo no celular, com a arara de latão e as quatro etiquetas de atalho no fim do hero', cap: 'No celular, o fim do hero com as etiquetas' },
        ],
        list: [
          ['Lookbook com rolagem horizontal', 'Cinco looks passam de lado enquanto a página rola, feito com GSAP e ScrollTrigger. "Comprar o look" coloca as peças do look na sacola.'],
          ['Menos movimento, mesma função', 'No celular e para quem prefere menos movimento (prefers-reduced-motion), o lookbook vira um carrossel simples com encaixe ao deslizar.'],
          ['Sacola no aparelho', 'As peças e a escolha de retirar ou entrega ficam no navegador. Não há banco, login nem envio a servidor.'],
          ['Aviso de demonstração', 'O site diz que é uma marca fictícia, que os preços são de exemplo e que nenhum pedido chega a uma loja real. Fica fora das buscas (noindex).'],
          ['GSAP e Lenis', 'Entrada do título, revelação na rolagem e rolagem suave, com o movimento desligado para quem prefere menos.'],
          ['Fotos com crédito', 'As fotos são de banco livre, e a página de créditos do site traz autor, link e licença de cada uma.'],
        ],
      },
      {
        title: 'Link',
        lead: 'No ar, para abrir no celular e montar uma sacola de teste.',
        body: ['É uma marca fictícia: serve de modelo para mostrar como ficaria o site da sua loja de roupas, calçados ou acessórios. Não há venda nem pedidos reais.'],
      },
    ],
  },
  cobogo: {
    name: ['Cobogó', 'Pet shop'],
    what: 'Site de pet shop com clínica veterinária: preço e tempo do banho na hora, consulta, vacina, rações e urgência com a mensagem pronta para o WhatsApp. Marca fictícia, feita como demonstração.',
    stack: 'TypeScript, Canvas, CSS, Vite, Vercel',
    url: PET_URL,
    urlLabel: 'pet.cassianjo.com.br',
    cover: { src: '/img/cobogo-home.webp', alt: 'Página inicial do Cobogó: um cachorro e um gato em janelas arqueadas sobre um muro de cobogó azul e amarelo, com os botões Ver preço do banho e Avisar uma urgência', cap: '' },
    tags: ['TypeScript', 'Canvas', 'CSS', 'Vite', 'Vercel'],
    ctaLabel: 'Abrir a demo no ar',
    chapters: [
      {
        title: 'O problema do dono',
        lead: 'O tutor quer saber quanto custa e quanto demora, e a loja responde isso o dia inteiro.',
        body: ['O preço do banho muda com o porte, o pelo e o tipo de tosa. Sem uma tabela à vista, cada tutor pergunta de novo, e o pedido chega sem o porte nem o dia. Quem está com o bicho passando mal precisa de outra coisa: saber se está aberto e avisar que vai chegar.'],
        steps: [
          ['Quem usa:', 'o tutor, quase sempre pelo celular.'],
          ['O que ele faz:', 'escolhe o bicho, o porte e o serviço, vê o preço e o tempo e monta o pedido.'],
          ['O que a loja ganha:', 'uma mensagem com serviço, porte, extras, dia e o valor visto no site.'],
        ],
      },
      {
        title: 'O que o site faz',
        lead: 'Do preço do banho ao aviso de urgência, sem cadastro.',
        steps: [
          ['Preço e tempo do banho.', 'Cão ou gato, porte ou pelo, tipo de tosa e extras. O valor muda na hora.'],
          ['Consulta e vacina.', 'O tutor escolhe o dia e o período, e a mensagem já sai escrita.'],
          ['Lista da loja.', 'Dez itens de exemplo, com filtro para cão e gato. O tutor marca o que precisa e pergunta se tem.'],
          ['Urgência.', 'Com a loja aberta, o botão avisa que o tutor está a caminho. Com a loja fechada, o site manda procurar um hospital 24 horas.'],
          ['Aberto ou fechado.', 'O topo mostra se a loja está aberta naquele momento e a que horas fecha.'],
        ],
        shots: [
          { src: '/img/cobogo-preco.webp', alt: 'Calculadora do banho com cão de porte médio e tosa completa, oito blocos acesos na parede e o valor de R$ 105, cerca de 2 horas', cap: 'Oito blocos acesos: duas horas de banho e tosa' },
          { src: '/img/cobogo-mensagem.webp', alt: 'Painel no celular com a mensagem de banho e tosa pronta, o preço de R$ 105, cerca de 2 horas, e o botão Copiar mensagem', cap: 'A mensagem pronta, no celular' },
        ],
      },
      {
        title: 'O muro que mostra o tempo',
        lead: 'Cada bloco de cobogó vale 15 minutos.',
        body: ['O cobogó é o bloco vazado criado no Recife, e aqui ele tem função. Na calculadora, cada fileira da parede vale uma hora: um banho de duas horas acende oito blocos. Na cena do banho, os blocos se abrem com a rolagem e revelam o cachorro no chuveiro enquanto o relógio avança.'],
        shots: [
          { src: '/img/cobogo-banho.webp', alt: 'Cena do banho em fundo azul: os blocos amarelos se abrem e mostram um cachorro sorrindo no chuveiro, com o relógio em 2h15', cap: 'O banho aparece conforme a página rola' },
        ],
      },
      {
        title: 'A abertura',
        lead: 'Um cachorro corre atrás da bola, e o muro se abre atrás dele.',
        shots: [
          { src: '/img/cobogo-abertura.webp', alt: 'Abertura do Cobogó: um cachorro azul corre atrás de uma bola de tênis diante de um muro amarelo, que se abre e mostra o site', cap: 'A abertura no meio do caminho' },
        ],
        list: [
          ['Desenhado em código', 'O cachorro tem articulações e galope calculados, desenhados em canvas. Não há vídeo nem GIF para baixar.'],
          ['Curta e fácil de pular', 'Dura cerca de 2 segundos e sai com um toque. Quem prefere menos movimento (prefers-reduced-motion) não vê a corrida.'],
        ],
      },
      {
        title: 'Por trás das telas',
        lead: 'Azul, amarelo e bichos animados, conferidos da tela pequena ao monitor grande.',
        shots: [
          { src: '/img/cobogo-loja.webp', alt: 'Seção Pergunte antes de sair de casa, com prateleiras de ração desenhadas, filtros para cão e gato e a lista do cliente ao lado', cap: 'A prateleira e a lista do tutor' },
          { src: '/img/cobogo-mobile.webp', alt: 'Cobogó no celular, com o horário de hoje, o título, o cachorro e o gato nas janelas e os botões Urgência e Marcar banho no rodapé', cap: 'No celular, urgência e banho sempre à mão' },
        ],
        list: [
          ['Preços conferidos', 'Um teste passa pelas 52 combinações de bicho, porte, serviço e extras e compara preço e tempo com a tabela.'],
          ['12 tamanhos de tela', 'O site foi conferido de 320 a 1920 pixels de largura, sem rolagem lateral nem texto cortado.'],
          ['Sem framework', 'A página usa HTML, CSS e TypeScript. A rolagem suave é carregada à parte.'],
          ['Aviso de demonstração', 'O site diz que a marca, os preços e o endereço são exemplos. A mensagem é montada para copiar e nada chega a uma loja real. Fica fora das buscas (noindex).'],
          ['Fotos com crédito', 'As fotos são do Pexels, com o link de cada uma no rodapé do site.'],
        ],
      },
      {
        title: 'Link',
        lead: 'No ar, para abrir no celular e montar um banho de teste.',
        body: ['É uma marca fictícia: serve de modelo para mostrar como ficaria o site do seu pet shop ou da sua clínica veterinária. Não há atendimento nem pedidos reais.'],
      },
    ],
  },
  brutalter: {
    name: ['Brutalter', 'Academia'],
    what: 'Site de academia: perguntas que viram apelido, semana de aulas e carteirinha, grade do dia, salas, planos e mensagem de aula teste pronta para copiar. Marca fictícia, feita como demonstração.',
    stack: 'TypeScript, Three.js, WebGL, Lenis, Vite, Vercel',
    url: ACADEMIA_URL,
    urlLabel: 'academia.cassianjo.com.br',
    cover: { src: '/img/brutalter-home.webp', alt: 'Página inicial do Brutalter: uma linha de espelho divide um homem largado na mesa do escritório, em cinza, e outro com as mãos na barra, em vermelho, com o título Seu outro eu pega pesado', cap: '' },
    tags: ['TypeScript', 'Three.js', 'WebGL', 'Lenis', 'Vite', 'Vercel'],
    ctaLabel: 'Abrir a demo no ar',
    chapters: [
      {
        title: 'O problema do dono',
        lead: 'Horário e preço são perguntados por mensagem, e quem nunca treinou fica só olhando.',
        body: ['Para escolher uma academia, a pessoa quer saber que aula cabe no dia dela, quanto paga e se vai ficar perdida na primeira vez. Se isso só aparece depois de uma conversa, muita dúvida fica sem ser feita.'],
        steps: [
          ['Quem usa:', 'quem está pensando em começar ou voltar a treinar, quase sempre pelo celular.'],
          ['O que faz:', 'responde quatro perguntas, vê as aulas e os planos e escolhe um horário de aula teste.'],
          ['O que a academia ganha:', 'uma mensagem pronta, com a aula escolhida.'],
        ],
      },
      {
        title: 'O que o site faz',
        lead: 'O espelho separa a rotina, em cinza, do Brutalter, em vermelho: a mesma pessoa, só que treinando.',
        steps: [
          ['Linha do espelho.', 'A pessoa arrasta a divisão no topo, e ela solta faíscas. Também funciona pelas setas do teclado.'],
          ['Solte seu Brutalter.', 'Quatro perguntas, 16 apelidos possíveis e uma semana de aulas montada com as respostas.'],
          ['Grade do dia.', 'Mostra a aula que está acontecendo ou a próxima, com filtro por tipo.'],
          ['Salas e planos.', 'Fotos com pontos de toque e preços de exemplo que mudam entre mês a mês e 12 meses.'],
          ['Aula teste.', 'A mensagem sai escrita, com a aula e o apelido, para copiar.'],
        ],
        shots: [
          { src: '/img/brutalter-apelido.webp', alt: 'Resultado das perguntas: o apelido Procrastinocaute em letras grandes, a semana de aulas e a prévia da carteirinha', cap: 'Apelido, semana e carteirinha' },
          { src: '/img/brutalter-grade.webp', alt: 'Seção Hoje na Brutalter em fundo vermelho, com os dias da semana, o filtro por tipo e a lista de aulas em letras grandes', cap: 'A grade abre no dia de hoje' },
        ],
      },
      {
        title: 'A abertura',
        lead: 'Um halter de 40 kg acerta o espelho, e os cacos caem mostrando o site.',
        shots: [
          { src: '/img/brutalter-abertura.webp', alt: 'Três momentos da abertura do Brutalter no celular: o halter voa em direção ao espelho, o vidro racha e os cacos caem mostrando o site em vermelho', cap: 'O voo, a batida e a queda' },
        ],
        list: [
          ['WebGL puro', 'Os cacos são um desenho só, e a queda é calculada na placa de vídeo. Não há vídeo para baixar.'],
          ['Curta e fácil de pular', 'Dura cerca de 2 segundos e sai com um toque. Quem prefere menos movimento (prefers-reduced-motion) não vê a abertura.'],
        ],
      },
      {
        title: 'A travessia',
        lead: 'Ao rolar a página, o halter de 2 kg e o de 40 kg se chocam na linha do espelho, até o mais pesado vencer.',
        shots: [
          { src: '/img/brutalter-travessia.webp', alt: 'Halter de 2 kg no lado cinza e halter de 40 kg no lado vermelho batendo na linha do espelho, com raios saindo do choque', cap: 'O choque dos dois na linha' },
        ],
        list: [
          ['Halteres em Three.js', 'O 3D só é carregado depois da abertura, para a primeira tela aparecer antes.'],
          ['Menos movimento, mesmo conteúdo', 'Para quem prefere menos movimento, a travessia já aparece no final.'],
        ],
      },
      {
        title: 'Por trás das telas',
        lead: 'Cinza e vermelho, cantos retos e letra larga, conferidos do celular ao computador.',
        shots: [
          { src: '/img/brutalter-mobile.webp', alt: 'Brutalter no celular, com o espelho dividido, o título Seu outro eu pega pesado e o botão Marcar aula teste', cap: 'O topo no celular' },
          { src: '/img/brutalter-carteirinha.webp', alt: 'Carteirinha em formato de story: metade cinza e metade vermelha, o apelido Procrastinocaute e a semana de aulas', cap: 'A carteirinha, 1080 por 1920' },
        ],
        list: [
          ['Carteirinha no aparelho', 'A imagem é desenhada no navegador. O nome, se a pessoa escrever, não sai do celular dela.'],
          ['Várias telas', 'Conferido de 320 a 1568 pixels de largura, sem rolagem lateral.'],
          ['Leve no celular', 'No teste em celular simulado, carrega em cerca de 2 segundos.'],
          ['Sem framework e sem banco', 'TypeScript e Vite, com Three.js na travessia e Lenis para a rolagem suave no computador.'],
          ['Aviso de demonstração', 'O site diz que a marca é fictícia e que preços, horários e aulas são exemplos. Nada é enviado. Fica fora das buscas (noindex).'],
          ['Fotos com crédito', 'As fotos são do Pexels, com os links no rodapé do site.'],
        ],
      },
      {
        title: 'Link',
        lead: 'No ar, para abrir no celular e soltar o seu Brutalter.',
        body: ['É uma marca fictícia: serve de modelo para mostrar como ficaria o site da sua academia ou do seu estúdio de treino. Não há matrícula nem aulas reais.'],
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
              <div><dt>No ar</dt><dd><a href={d.url} target="_blank" rel="noopener noreferrer">{d.urlLabel}</a></dd></div>
            </dl>
          </div>
        </section>

        <section className="case-cover">
          <div className="wrap">
            <div className="media" data-clip>
              <img className="img1" src={d.cover.src} alt={d.cover.alt} width={1600} height={1000} />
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
