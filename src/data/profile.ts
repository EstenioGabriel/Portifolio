export const profile = {
  name: 'Estênio Gabriel',
  photo: '/images/perfil/perfil.JPEG',
  title: 'Graduando em Análise e Desenvolvimento de Sistemas',
  university: 'Universidade de Fortaleza',
  bio: 'Aqui você pode encontrar alguns projetos desenvolvidos durante minha jornada acadêmica.',
  email: 'esteniogabrieldelima@gmail.com',
  links: {
    github: 'https://github.com/EstenioGabriel',
    linkedin: 'https://www.linkedin.com/in/esteniogabriel/',
  },
}

export const about = {
  highlight: 'Análise e Desenvolvimento de Sistemas',
  paragraphs: [
    'Sou estudante de Análise e Desenvolvimento de Sistemas na Universidade de Fortaleza, em busca de unir teoria e prática para criar soluções úteis e bem feitas.',
    'Tenho interesse por desenvolvimento full stack, infraestrutura em nuvem e redes. Gosto de saber como as coisas funcionam e no que eu posso contribuir, curioso e sempre com vontade de aprender mais.',
    'Durante a graduação, venho desenvolvendo projetos acadêmicos que me ajudaram a evoluir na área de tecnologia, no trabalho em equipe e na organização de código com Git.',
  ],
  education: {
    course: 'Análise e Desenvolvimento de Sistemas',
    institution: 'Universidade de Fortaleza',
    status: 'Em andamento',
  },
}

export const skillGroups = [
  {
    title: 'Frontend',
    items: [
      { name: 'HTML & CSS', icons: ['/icons/tech/html5.svg', '/icons/tech/css3.svg'] },
      { name: 'JavaScript', icons: ['/icons/tech/javascript.svg'] },
      { name: 'React', icons: ['/icons/tech/react.svg'] },
      { name: 'TypeScript', icons: ['/icons/tech/typescript.svg'] },
    ],
  },
  {
    title: 'Backend',
    items: [
      { name: 'Java', icons: ['/icons/tech/java.svg'] },
      { name: 'Node.js', icons: ['/icons/tech/nodejs.svg'] },
      { name: 'Express', icons: ['/icons/tech/express.svg'] },
    ],
  },
  {
    title: 'Banco de dados',
    items: [
      { name: 'MySQL', icons: ['/icons/tech/mysql.svg'] },
      { name: 'Supabase', icons: ['/icons/tech/supabase.svg'] },
    ],
  },
  {
    title: 'Infraestrutura',
    items: [
      { name: 'Cloud (EC2)', icons: ['/icons/tech/aws.svg'] },
      { name: 'Redes', icons: ['/icons/tech/network.svg'] },
      { name: 'Linux', icons: ['/icons/tech/linux.svg'] },
      { name: 'Windows', icons: ['/icons/tech/windows.svg'] },
    ],
  },
  {
    title: 'Low-code',
    items: [{ name: 'Power Platform', icons: ['/icons/tech/power-platform.svg'] }],
  },
  {
    title: 'Ferramentas',
    items: [
      { name: 'Git', icons: ['/icons/tech/git.svg'] },
      { name: 'GitHub', icons: ['/icons/tech/github.svg'] },
    ],
  },
]

export const skillDetails: Record<string, { description: string; usedIn: string[] }> = {
  'HTML & CSS': {
    description: 'Estrutura e estilo das páginas do site.',
    usedIn: ['The Gigabyte Show', 'Consulta de Placas'],
  },
  JavaScript: {
    description: 'Linguagem para lógica e interatividade, tanto no navegador quanto no servidor.',
    usedIn: ['The Gigabyte Show', 'Consulta de Placas', 'Desenvolvimento em Nuvem', 'Clínica Veterinária'],
  },
  React: {
    description: 'Biblioteca para construir interfaces a partir de componentes.',
    usedIn: ['CarFy', 'Clínica Veterinária'],
  },
  TypeScript: {
    description: 'JavaScript com tipagem, para deixar o código mais previsível e fácil de manter.',
    usedIn: ['CarFy'],
  },
  Java: {
    description: 'Linguagem orientada a objetos usada em projetos acadêmicos.',
    usedIn: ['Barraca Tipo', 'Protótipo', 'Arquitetura de Sistemas'],
  },
  'Node.js': {
    description: 'Ambiente para executar JavaScript no servidor.',
    usedIn: ['Desenvolvimento em Nuvem', 'Estoque orientado a eventos'],
  },
  Express: {
    description: 'Framework para criar rotas e APIs com Node.js.',
    usedIn: ['Desenvolvimento em Nuvem', 'Estoque orientado a eventos'],
  },
  MySQL: {
    description: 'Banco de dados relacional, modelado até a 3ª forma normal.',
    usedIn: ['Clínica Veterinária'],
  },
  Supabase: {
    description: 'Banco PostgreSQL na nuvem, com autenticação e API prontas.',
    usedIn: ['CarFy', 'Estoque orientado a eventos'],
  },
  'Cloud (EC2)': {
    description: 'Servidor virtual na AWS para publicar aplicações e validar o funcionamento pela URL.',
    usedIn: ['Desenvolvimento em Nuvem'],
  },
  Redes: {
    description: 'Conceitos de redes, incluindo a configuração de VLANs em laboratório.',
    usedIn: ['Laboratório de VLANs'],
  },
  Linux: {
    description: 'Sistema operacional para servidores e uso pelo terminal.',
    usedIn: ['Disciplinas da graduação'],
  },
  Windows: {
    description: 'Sistema operacional usado no dia a dia e nos estudos de infraestrutura.',
    usedIn: ['Disciplinas da graduação'],
  },
  'Power Platform': {
    description: 'Plataforma low-code da Microsoft para criar apps, automações e indicadores.',
    usedIn: ['Universidade Corporativa (Hackathon UNIFOR Hub x M. Dias Branco)'],
  },
  Git: {
    description: 'Controle de versão do código, com histórico e ramificações.',
    usedIn: ['Todos os repositórios do GitHub'],
  },
  GitHub: {
    description: 'Hospedagem de repositórios e publicação de sites com GitHub Pages.',
    usedIn: ['The Gigabyte Show', 'Consulta de Placas'],
  },
}

export const projects = [
  {
    title: 'CarFy',
    description:
      'Plataforma web para localizar serviços automotivos em Fortaleza-CE. Conecta motoristas a mecânicas, lava-jatos, borracharias, reboques, postos e eletropostos por meio de um mapa interativo com geolocalização em tempo real.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Leaflet'],
    image: '/images/projetos/carfy.png',
    github: 'https://github.com/EstenioGabriel/CarFyWebsite',
    demo: 'https://carfyproject.vercel.app',
  },
  {
    title: 'The Gigabyte Show',
    description:
      'Jogo de perguntas e respostas de matemática inspirado no Show do Milhão. Cada resposta certa soma pontos, a dificuldade aumenta conforme o progresso e o jogo mostra a pontuação final. Projeto da disciplina de Matemática (UNIFOR, 2025.1).',
    tags: ['HTML & CSS', 'JavaScript'],
    image: '/images/projetos/gigabyte-show.png',
    github: 'https://github.com/EstenioGabriel/Trabalho-Gigabyte-Show',
    demo: 'https://esteniogabriel.github.io/Trabalho-Gigabyte-Show/',
  },
  {
    title: 'Consulta de Placas',
    description:
      'Programa em JavaScript que usa a sequência de Fibonacci para identificar o estado de uma placa de veículo da Região Sudeste (ES, RJ e SP). Projeto da disciplina de Matemática (UNIFOR, 2025.1).',
    tags: ['HTML & CSS', 'JavaScript'],
    image: '/images/projetos/consulta-placas.png',
    github: 'https://github.com/EstenioGabriel/Trabalho-Consulta-Placas',
    demo: 'https://esteniogabriel.github.io/Trabalho-Consulta-Placas/',
  },
]

export const featuredExperience = {
  eyebrow: 'Hackathon · UNIFOR Hub',
  title: 'Universidade Corporativa da M. Dias Branco',
  role: 'Aluno bolsista pesquisador da UNIFOR',
  team: 'Equipe 4TECH',
  period: '06/07/2026 – 25/11/2026',
  stats: [{ value: '4 meses', label: 'de desenvolvimento' }],
  description:
    'Participei da 4ª edição do hackathon do UNIFOR Hub, em parceria com a M. Dias Branco, onde eu e minha equipe da 4TECH desenvolvemos uma solução em Power Platform para a universidade corporativa da empresa.',
  responsibilities: [
    'Atuei como desenvolvedor na construção do app.',
    'Representei a equipe e conduzi as reuniões da 4TECH.',
  ],
  result:
    'Um app da universidade corporativa, construído dentro do ecossistema Microsoft da M. Dias Branco. Planilhas brutas são inseridas e os indicadores são calculados automaticamente, o que libera a equipe da universidade corporativa para ações estratégicas.',
  tags: ['Power Platform', 'Automação', 'Indicadores'],
  photos: [
    { src: '/images/hackathon/fluxo.svg', fit: 'contain' as const, ratio: '10 / 3' },
    { src: '/images/hackathon/DemoDay.JPEG' },
    { src: '/images/hackathon/logoTime.JPEG', fit: 'contain' as const, ratio: '1 / 1' },
    { src: '/images/hackathon/expediente-5-minutos.jpg' },
  ],
}
