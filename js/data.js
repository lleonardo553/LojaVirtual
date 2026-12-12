/* ESCALA — dados da loja (demonstração) */

export const CATEGORIES = [
  { id: 'marketing', name: 'Marketing Digital', icon: 'trending' },
  { id: 'financas', name: 'Finanças', icon: 'wallet' },
  { id: 'idiomas', name: 'Idiomas', icon: 'globe' },
  { id: 'desenvolvimento', name: 'Desenvolvimento', icon: 'code' },
  { id: 'fotografia', name: 'Fotografia', icon: 'camera' },
  { id: 'gastronomia', name: 'Gastronomia', icon: 'flame' },
  { id: 'ia', name: 'Inteligência Artificial', icon: 'sparkles' },
  { id: 'saude', name: 'Saúde e Bem-estar', icon: 'heart-pulse' },
  { id: 'mindset', name: 'Mentalidade', icon: 'mountain' },
];

export const PRODUCTS = [
  {
    id: 'marketing-master',
    title: 'Marketing Máster: 7 Estratégias para Aumentar Suas Vendas em 500%',
    short: 'Do Zero ao Posicionamento Digital',
    category: 'marketing',
    price: 127, oldPrice: 497,
    rating: 4.9, reviews: 2847, sales: 12840,
    badge: 'mais-vendido',
    image: 'images/produtos/marketing-master.jpg',
    tagline: '+500% em vendas em 90 dias',
    description:
      'Curso completo para dominar as 7 estratégias mais eficientes do marketing digital moderno: funis de venda, anúncios pagos, copywriting que converte e posicionamento de autoridade. Feito por especialistas de mercado para quem quer escalar sem depender de grandes orçamentos.',
    features: [
      '7 módulos aprofundados em vídeo e PDF',
      'Templates de funis, anúncios e copies',
      'Sessões ao vivo com mentoria 1-a-1',
      'Comunidade de alunos com suporte VIP',
      'Certificado de conclusão',
      'Acesso vitalício e atualizações',
    ],
    installments: 6,
    goal: 'Vendas',
  },
  {
    id: 'financas-inteligentes',
    title: 'Finanças Inteligentes: R$ 10 mil em 12 Meses',
    short: 'Do Zero às Primeiras Economias',
    category: 'financas',
    price: 97, oldPrice: 397,
    rating: 4.8, reviews: 1532, sales: 9860,
    badge: 'oferta',
    image: 'images/produtos/financas-inteligentes.jpg',
    tagline: 'Organize, invista e dobre sua renda extra',
    description:
      'Um sistema completo de finanças pessoais: do controle do básico ao investimento inteligente. Entenda orçamento, reserva de emergência, renda extra e a jornada do R$ 10 mil em 12 meses — com planilhas, checklists e mentoria de especialistas.',
    features: [
      'Planilhas de orçamento editáveis',
      'Guia prático de investimentos iniciais',
      'Estratégias de renda extra mensuráveis',
      'Roadmap de 12 meses passo a passo',
      'Templates de metas financeiras',
      'Acesso vitalício e atualizações',
    ],
    installments: 3,
    goal: 'Renda extra',
  },
  {
    id: 'ingles-fluente',
    title: 'Inglês Fluente: Do Zero ao Avançado em 30 Dias',
    short: 'Domine o Inglês do Zero',
    category: 'idiomas',
    price: 87, oldPrice: 297,
    rating: 4.7, reviews: 3120, sales: 19230,
    badge: 'novo',
    image: 'images/produtos/ingles-fluente.jpg',
    tagline: 'Converse com confiança em 30 dias',
    description:
      'Método acelerado para sair do zero ao domínio conversacional. 30 sessões práticas com áudios, quadros visuais e técnicas de memorização ativa. Perfeito para quem precisa conversar, assistir vídeos e se destacar profissionalmente.',
    features: [
      '30 dias de aulas diárias',
      'Mais de 200 frases do dia a dia',
      'Certificado de fluência de conversão',
      'Áudios de imersão e vocabulário útil',
      'Mapa de progresso diário',
      'Comunidade de alunos ativa',
    ],
    installments: 4,
    goal: 'Idiomas',
  },
  {
    id: 'codelab',
    title: 'CodeLab: Desenvolvedor Full-Stack do Zero',
    short: 'Do Primeiro Código ao Deploy',
    category: 'desenvolvimento',
    price: 147, oldPrice: 597,
    rating: 4.9, reviews: 1845, sales: 7430,
    badge: 'mais-vendido',
    image: 'images/produtos/codelab.jpg',
    tagline: 'Domine lógica, front e back-end',
    description:
      'O curso definitivo para quem quer virar desenvolvedor full-stack: lógica, JavaScript, HTML/CSS, React, Node.js e deploy em produção. Projetos reais, desafios resolvidos e mentoria da comunidade de alunos ativos.',
    features: [
      'Trilha completa front-end + back-end',
      'Mais de 120 horas de aulas em vídeo',
      'Projetos reais para o portfólio',
      'Mentoria e revisão de código',
      'Guia de entrevistas e carreira',
      'Certificado com código verificável',
    ],
    installments: 6,
    goal: 'Carreira',
  },
  {
    id: 'fotografia-criativa',
    title: 'Fotografia Criativa: Do Iniciante ao Retrato Profissional',
    short: 'Domine luz, composição e storytelling',
    category: 'fotografia',
    price: 77, oldPrice: 297,
    rating: 4.8, reviews: 987, sales: 4320,
    badge: 'novo',
    image: 'images/produtos/fotografia-criativa.jpg',
    tagline: 'Tire fotos com cara de estúdio',
    description:
      'Domine as técnicas que separam quem tira fotos de quem cria imagens. Iluminação, composição, storytelling visual e pós-produção com presets prontos — tudo adaptado para fotógrafos iniciantes e formadores de conteúdo.',
    features: [
      'Conceitos de luz e composição',
      'Workflow de fotografia + pós-produção',
      'Presets de edição prontos',
      'Guia de storytelling visual',
      'Checklist de preparação de sessão',
      'Acesso vitalício e atualizações',
    ],
    installments: 3,
    goal: 'Criatividade',
  },
  {
    id: 'chef-em-casa',
    title: 'Chef em Casa: Receitas Incríveis para Sua Família',
    short: 'Cozinhe como um chefe, com praticidade',
    category: 'gastronomia',
    price: 57, oldPrice: 197,
    rating: 4.6, reviews: 2103, sales: 11280,
    badge: 'oferta',
    image: 'images/produtos/chef-em-casa.jpg',
    tagline: '120 receitas em 30 minutos',
    description:
      'O curso que simplifica a gastronomia do dia a dia. Aprenda as técnicas essenciais para transformar ingredientes simples em pratos incríveis — refeições rápidas, pratos festivos e congelamento inteligente.',
    features: [
      '120 receitas com fotos e instruções',
      'Técnicas de culinária básica',
      'Planejamento de cardápio semanal',
      'Dicas para economizar e reduzir desperdício',
      'Checklist de ingredientes e utensílios',
      'Acesso vitalício e atualizações',
    ],
    installments: 2,
    goal: 'Culinária',
  },
  {
    id: 'ia-para-negocios',
    title: 'IA para Negócios: Automatize, Venda e Escala com IA',
    short: 'Domine as ferramentas de IA para crescer',
    category: 'ia',
    price: 117, oldPrice: 497,
    rating: 4.9, reviews: 1468, sales: 9870,
    badge: 'exclusivo',
    image: 'images/produtos/ia-para-negocios.jpg',
    tagline: 'A primeira arma do seu negócio',
    description:
      'O guia prático de IA para quem quer crescer sem ter engenheiro de IA: prompts poderosos, automação de atendimento, criação de conteúdo com assistentes e 4 sistemas prontos para implementar em 7 dias.',
    features: [
      'Biblioteca de prompts prontos e testados',
      'Automação de atendimento 24/7',
      'Criação de conteúdo com IA',
      'Sistemas de escrita para vendas',
      'Cases de receita com IA',
      'Acesso vitalício e atualizações',
    ],
    installments: 6,
    goal: 'Vendas e Crescimento',
  },
  {
    id: 'vive-saudavel',
    title: 'Viva Saudável: Transforme Seu Corpo e sua Rotina',
    short: 'Treine, alimente-se e viva melhor',
    category: 'saude',
    price: 67, oldPrice: 237,
    rating: 4.7, reviews: 1764, sales: 10560,
    badge: 'oferta',
    image: 'images/produtos/vive-saudavel.jpg',
    tagline: 'Exercício e alimentação sem culpa',
    description:
      'Um plano completo de saúde e bem-estar: treinos acessíveis em casa, alimentação simples e equilibrada e hábitos que duram. Sem fórmulas mágicas — apenas um caminho sustentável para se sentir melhor.',
    features: [
      'Treinos de 20/30 minutos em casa',
      'Cardápios equilibrados e práticos',
      'Rotinas de manhã e de noite',
      'Mentalidade para persistir',
      'Templates de acompanhamento semanal',
      'Acesso vitalício e atualizações',
    ],
    installments: 3,
    goal: 'Saúde',
  },
  {
    id: 'alta-performance',
    title: 'Alta Performance: Conquiste Resultados Consistentes',
    short: 'Disciplina, foco e resultados',
    category: 'mindset',
    price: 87, oldPrice: 297,
    rating: 4.8, reviews: 2340, sales: 13470,
    badge: 'mais-vendido',
    image: 'images/produtos/alta-performance.jpg',
    tagline: 'Disciplina que entrega resultado',
    description:
      'O sistema de mentalidade de alta performance: disciplina estratégica, foco profundo e rotina de evolução. Um framework prático para sair do caos e construir resultados consistentes — no trabalho, nos estudos ou no negócio.',
    features: [
      'Framework de disciplina diária',
      'Técnicas de foco profundo',
      'Roteiro de 90 dias',
      'Rituais de manhã e de noite',
      'Templates de metas e acompanhamento',
      'Acesso vitalício e atualizações',
    ],
    installments: 4,
    goal: 'Resultados',
  },
];

export const COUPONS = {
  PROMO10: { percent: 10, label: '10% de desconto' },
  DESC20: { percent: 20, label: '20% de desconto' },
  VIVAA25: { percent: 25, label: '25% na entrada' },
};

export const TESTIMONIALS = [
  {
    name: 'Camila R.',
    role: 'Empreendedora digital',
    stars: 5,
    text: 'As estratégias do Marketing Máster me ajudaram a dobrar meu faturamento em 3 meses. O conteúdo é direto, sem enrolação.',
    initials: 'CR',
  },
  {
    name: 'Rafael M.',
    role: 'Desenvolvedor júnior',
    stars: 5,
    text: 'CodeLab foi o divisor de águas na minha carreira. Ao final do curso já fiz do meu primeiro SaaS real e concorri a meu emprego dos sonhos.',
    initials: 'RM',
  },
  {
    name: 'Beatriz L.',
    role: 'Influenciadora',
    stars: 5,
    text: 'A IA para Negócios me poupou horas por dia. Automatizo respostas, crio conteúdo e o resultado aparece nas vendas logo na primeira semana.',
    initials: 'BL',
  },
];

export const REVIEWS = {
  'marketing-master': [
    { name: 'Ana Paula', role: 'Gestora de marketing', rating: 5, text: 'Excelente curso. As estratégias são aplicáveis na prática e o suporte responde rápido. Já está no meu segundo empreendimento.' },
    { name: 'Lucas T.', role: 'Empreendedor', rating: 5, text: 'Assuntos concretos e exemplos reais. Meu custo de aquisição caiu bastante nas primeiras semanas.' },
    { name: 'Fernanda S.', role: 'Freelancer', rating: 4, text: 'Muito bom conteúdo. Só recomendo que quem já domina anúncios reserve o tempo de assistir com calma.' },
  ],
  'financas-inteligentes': [
    { name: 'Juliana R.', role: 'Professora', rating: 5, text: 'Finalmente uma planilha simples de me guiar. Já consegui pagar minhas dívidas e começar a investir no segundo mês.' },
    { name: 'Marcos P.', role: 'Início na renda extra', rating: 4, text: 'Muito claro. Falta um pouco mais de prática de investimentos em renda fixa, mas vale o investimento.' },
  ],
  'ingles-fluente': [
    { name: 'Cristina A.', role: 'Estudante de TI', rating: 5, text: 'Duas semanas de estudo e comecei a assistir vídeos em inglês sem legenda. A confiança cresceu muito.' },
    { name: 'Pedro H.', role: 'Profissional de vendas', rating: 5, text: 'Frases do dia a dia foram ouro. Enfim consigo me expressar em reuniões internacionais.' },
  ],
  'codelab': [
    { name: 'André V.', role: 'Dev front-end', rating: 5, text: 'O melhor curso de carreira que já comprei. Os projetos são reais e o portfólio apareceu naturalmente.' },
    { name: 'Beatriz M.', role: 'Designer', rating: 4, text: 'Inspirador e prático. O ideal é acompanhar com um editor moderno ao lado, mas tudo funciona bem.' },
    { name: 'Felipe K.', role: 'Estudante', rating: 5, text: 'Aprendi lógica, HTML, CSS e React em 3 meses e já me senti pronto para a vida profissional.' },
  ],
  'fotografia-criativa': [
    { name: 'Luiza B.', role: 'Fotógrafa', rating: 5, text: 'A forma como aborda a luz é sensacional. Minhas fotos mudaram completamente desde o meu primeiro estúdio.' },
    { name: 'João V.', role: 'Influenciador', rating: 4, text: 'Conteúdo incrível e muito visual. Os presets mudaram completamente a minha pós-produção.' },
  ],
  'chef-em-casa': [
    { name: 'Marta C.', role: 'Mãe de 3', rating: 5, text: 'As receitas são rápidas e simples de testar. A minha família tornou-se fã de por mais vegetais no almoço.' },
    { name: 'Rafael A.', role: 'Iniciante', rating: 4, text: 'Conteúdo muito completo. Recomendo começar pelas refeições para duas.' },
  ],
  'ia-para-negocios': [
    { name: 'Renata F.', role: 'CEO', rating: 5, text: 'Horas economizadas por semana e resultado já na primeira semana de trabalho. Plano de 7 dias funcionou perfeitamente.' },
    { name: 'Tomás L.', role: 'Consultor', rating: 5, text: 'A biblioteca de prompts é a melhor que já vi. Impressiona o poder prático da IA.' },
    { name: 'Fernanda R.', role: 'Social media', rating: 4, text: 'Muito aprofundado e visual. Fez a principal diferença na minha agenda de conteúdo.' },
  ],
  'vive-saudavel': [
    { name: 'Camilo S.', role: 'Iniciante', rating: 5, text: 'O plano é realista e sustentável. Em 2 meses já me sinto mais disposto e melhor alimentado.' },
    { name: 'Ana M.', role: 'Fã de corrida', rating: 4, text: 'Conteúdo muito objetivo, sem culpa nem exageros. O cardápio semanal ajudou bastante.' },
  ],
  'alta-performance': [
    { name: 'Bruno R.', role: 'CEO', rating: 5, text: 'Um framework para transformar minha rotina. Consegui implementar o roteiro de 90 dias na prática.' },
    { name: 'Letícia F.', role: 'Analista', rating: 5, text: 'A disciplina pode ser difícil, mas a motivação para persistir é grande. Recomendo a todos.' },
  ],
};

export const AFFILIATE = {
  code: 'ADM-30',
  url: 'https://loja.escala.app/r/ADM-30',
  commission: 30,
  stats: [
    { value: '30%', label: 'Comissão por venda' },
    { value: '30', label: 'Dias para pagamento' },
    { value: '7', label: 'Dias de garantia' },
    { value: '∞', label: 'Vendas ilimitadas' },
  ],
  steps: [
    {
      title: 'Copie seu link exclusivo',
      text: 'Receba um link único que rastreia cada venda feita por você. Sem cadastro complicado.',
    },
    {
      title: 'Compartilhe onde quiser',
      text: 'Redes sociais, blog, e-mail ou mensagens. Cada clique no seu link é uma chance de ganhar.',
    },
    {
      title: 'Receba seu pagamento',
      text: 'Após 30 dias de pagamento, a comissão é liberada automaticamente via Pix ou transferência.',
    },
  ],
  faqs: [
    {
      q: 'Quanto eu ganho por venda?',
      a: 'Você ganha uma comissão de 30% sobre o valor do produto vendido por seu link. Não há limite de vendas nem limite de comissão por mês.',
    },
    {
      q: 'Como recebo minha comissão?',
      a: 'Após 30 dias de confirmação da venda, a comissão é enviada via Pix ou transferência para a conta cadastrada. O pagamento é automático e 100% digital.',
    },
    {
      q: 'Preciso de um site próprio para ser afiliado?',
      a: 'Não. Você pode promover pelo celular em redes sociais, mensagens ou e-mail. Não é necessário ter site, blog ou audiência — apenas compartilhe seu link.',
    },
    {
      q: 'Posso compartilhar o link em outras redes sociais?',
      a: 'Sim. Você pode promover pelo Instagram, TikTok, WhatsApp, blogs e e-mail. Não repita materiais de outros afiliados nem venda seu link.',
    },
  ],
};

export const BRAND = {
  name: 'ESCALA',
  tagline: 'Infoprodutos que escalam',
  url: 'https://loja.escala.app',
};

export function getProduct(id) {
  return PRODUCTS.find((p) => p.id === id);
}

export function categoryName(id) {
  const c = CATEGORIES.find((c) => c.id === id);
  return c ? c.name : 'Geral';
}

export function discountPercent(p) {
  return Math.round((1 - p.price / p.oldPrice) * 100);
}

export function installmentValue(p) {
  return p.price / p.installments;
}

export function formatBRL(v) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v);
}
