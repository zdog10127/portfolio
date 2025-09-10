import { Project } from '../types/project';

export const projectsData: Project[] = [
  {
    id: 'video-processing',
    name: 'Video Processing System',
    description: 'Sistema avançado de processamento de vídeos com TypeScript, oferecendo funcionalidades de edição e conversão em tempo real.',
    detailedDescription: 'Um sistema completo para processamento de vídeos que permite aos usuários fazer upload, editar, converter e otimizar vídeos de forma eficiente. Utiliza tecnologias modernas como TypeScript para garantir código robusto e WebAssembly para processamento de alta performance.',
    language: 'TypeScript',
    stars: 12,
    forks: 3,
    updated: 'Aug 19, 2025',
    topics: ['typescript', 'video', 'processing', 'real-time', 'webassembly'],
    githubUrl: 'https://github.com/zdog10127/video-processing',
    liveUrl: 'https://video-processor.gabrielteles.dev',
    demoUrl: 'https://youtube.com/watch?v=demo123',
    color: 'from-blue-600 to-purple-600',
    category: 'Backend',
    status: 'completed',
    timeline: '3 meses',
    images: [
      {
        id: '1',
        url: 'https://via.placeholder.com/800x450/4F46E5/FFFFFF?text=Video+Dashboard',
        alt: 'Dashboard principal do sistema',
        caption: 'Interface principal de upload e gerenciamento',
        type: 'screenshot'
      },
      {
        id: '2',
        url: 'https://via.placeholder.com/800x450/7C3AED/FFFFFF?text=Video+Editor',
        alt: 'Editor de vídeo',
        caption: 'Interface de edição com timeline avançada',
        type: 'screenshot'
      },
      {
        id: '3',
        url: 'https://via.placeholder.com/800x450/2563EB/FFFFFF?text=Architecture',
        alt: 'Arquitetura do sistema',
        caption: 'Diagrama da arquitetura em microserviços',
        type: 'diagram'
      }
    ],
    techStack: [
      { name: 'TypeScript', icon: '⚡', color: '#3178C6', category: 'frontend' },
      { name: 'Node.js', icon: '🟢', color: '#339933', category: 'backend' },
      { name: 'WebAssembly', icon: '🔧', color: '#654FF0', category: 'tool' },
      { name: 'FFmpeg', icon: '🎬', color: '#007808', category: 'tool' },
      { name: 'Redis', icon: '🔴', color: '#DC382D', category: 'database' },
      { name: 'Docker', icon: '🐳', color: '#2496ED', category: 'cloud' }
    ],
    challenges: [
      'Otimização de performance para processamento de vídeos grandes',
      'Implementação de processamento em tempo real usando WebAssembly',
      'Gerenciamento eficiente de memória durante conversões',
      'Criação de uma API escalável para múltiplos usuários simultâneos'
    ],
    learnings: [
      'Aprofundamento em processamento de mídia com JavaScript',
      'Uso avançado de WebAssembly para performance crítica',
      'Arquitetura de microserviços para aplicações intensivas',
      'Otimização de algoritmos para processamento paralelo'
    ],
    features: [
      'Upload de múltiplos formatos de vídeo',
      'Editor visual com timeline interativa',
      'Conversão entre formatos populares',
      'Compressão inteligente com preservação de qualidade',
      'API RESTful para integração',
      'Sistema de filas para processamento assíncrono'
    ]
  },
  {
    id: 'metropole-garage',
    name: 'Metropole Garage System',
    description: 'Sistema completo de gerenciamento de veículos para o Metropole GG, com interface intuitiva e funcionalidades avançadas.',
    detailedDescription: 'Plataforma web completa para gerenciamento de garagem no servidor de GTA RP Metropole. Inclui sistema de compra/venda, histórico, manutenção e personalização de veículos com integração em tempo real com o servidor de jogo.',
    language: 'JavaScript',
    stars: 8,
    forks: 2,
    updated: 'Aug 8, 2024',
    topics: ['javascript', 'garage', 'management', 'automotive', 'gta-rp'],
    githubUrl: 'https://github.com/zdog10127/metropole-garage',
    liveUrl: 'https://garage.metropolerg.com',
    color: 'from-yellow-500 to-orange-600',
    category: 'Full Stack',
    status: 'completed',
    timeline: '4 meses',
    images: [
      {
        id: '1',
        url: 'https://via.placeholder.com/800x450/F59E0B/FFFFFF?text=Garage+Dashboard',
        alt: 'Dashboard da garagem',
        caption: 'Painel principal com todos os veículos',
        type: 'screenshot'
      },
      {
        id: '2',
        url: 'https://via.placeholder.com/800x450/EA580C/FFFFFF?text=Vehicle+Details',
        alt: 'Detalhes do veículo',
        caption: 'Página de detalhes e customização',
        type: 'screenshot'
      }
    ],
    techStack: [
      { name: 'JavaScript', icon: '⚡', color: '#F7DF1E', category: 'frontend' },
      { name: 'React', icon: '⚛️', color: '#61DAFB', category: 'frontend' },
      { name: 'Node.js', icon: '🟢', color: '#339933', category: 'backend' },
      { name: 'MySQL', icon: '🗄️', color: '#4479A1', category: 'database' },
      { name: 'Socket.io', icon: '🔌', color: '#010101', category: 'tool' }
    ],
    challenges: [
      'Integração em tempo real com servidor FiveM',
      'Sincronização de dados entre jogo e aplicação web',
      'Interface responsiva para diferentes dispositivos',
      'Sistema de permissões complexo para diferentes roles'
    ],
    learnings: [
      'Integração com APIs de jogos externos',
      'Desenvolvimento de sistemas em tempo real',
      'UX/UI design para aplicações de nicho',
      'Arquitetura de dados para gaming'
    ],
    features: [
      'Visualização 3D de veículos',
      'Sistema de compra e venda',
      'Histórico detalhado de transações',
      'Customização avançada de veículos',
      'Chat integrado para negociações',
      'Sistema de avaliação de vendedores'
    ]
  },
  {
    id: 'react-pokedex',
    name: 'React Pokédex',
    description: 'Pokédex moderna e responsiva desenvolvida em React, consumindo API externa com design elegante e animações fluidas.',
    detailedDescription: 'Uma implementação moderna da clássica Pokédex, utilizando a PokéAPI para buscar informações detalhadas sobre Pokémon. Features incluem busca avançada, filtros por tipo, favoritos e comparação entre Pokémon com animações suaves.',
    language: 'TypeScript',
    stars: 24,
    forks: 8,
    updated: 'Oct 5, 2022',
    topics: ['react', 'pokemon', 'api', 'responsive', 'typescript'],
    githubUrl: 'https://github.com/zdog10127/react-pokedex',
    liveUrl: 'https://pokedex.gabrielteles.dev',
    demoUrl: 'https://youtube.com/watch?v=pokemon-demo',
    color: 'from-red-500 to-pink-600',
    category: 'Frontend',
    status: 'completed',
    timeline: '2 meses',
    images: [
      {
        id: '1',
        url: 'https://via.placeholder.com/800x450/EF4444/FFFFFF?text=Pokemon+Grid',
        alt: 'Grid de Pokémon',
        caption: 'Vista principal com todos os Pokémon',
        type: 'screenshot'
      },
      {
        id: '2',
        url: 'https://via.placeholder.com/800x450/EC4899/FFFFFF?text=Pokemon+Details',
        alt: 'Detalhes do Pokémon',
        caption: 'Página detalhada com stats e evoluções',
        type: 'screenshot'
      },
      {
        id: '3',
        url: 'https://via.placeholder.com/800x450/F97316/FFFFFF?text=Responsive+Design',
        alt: 'Design responsivo',
        caption: 'Versão mobile da aplicação',
        type: 'mockup'
      }
    ],
    techStack: [
      { name: 'React', icon: '⚛️', color: '#61DAFB', category: 'frontend' },
      { name: 'TypeScript', icon: '⚡', color: '#3178C6', category: 'frontend' },
      { name: 'Tailwind CSS', icon: '🎨', color: '#06B6D4', category: 'frontend' },
      { name: 'Framer Motion', icon: '🎭', color: '#BB4B96', category: 'frontend' },
      { name: 'React Query', icon: '🔄', color: '#FF4154', category: 'tool' }
    ],
    challenges: [
      'Otimização de performance com grandes datasets',
      'Implementação de busca e filtros eficientes',
      'Design responsivo para diferentes tamanhos de tela',
      'Gerenciamento de estado complexo para favoritos e filtros'
    ],
    learnings: [
      'Consumo eficiente de APIs externas',
      'Técnicas avançadas de otimização React',
      'Design system e componentização',
      'Animações performáticas com Framer Motion'
    ],
    features: [
      'Busca instantânea por nome ou número',
      'Filtros por tipo, geração e habilidades',
      'Sistema de favoritos persistente',
      'Comparação detalhada entre Pokémon',
      'Visualização de cadeia evolutiva',
      'Dark/Light mode toggle'
    ]
  },
  {
    id: 'darkshame-platform',
    name: 'DarkShame Gaming Platform',
    description: 'Plataforma social para gamers com sistema de chat, criação de jogos e comunidade integrada, desenvolvida em C#.',
    detailedDescription: 'Plataforma completa para comunidade gaming que combina rede social, criação de jogos indie e sistema de streaming. Desenvolvida em C# com ASP.NET Core, oferece ferramentas para desenvolvedores indie e streamers.',
    language: 'C#',
    stars: 15,
    forks: 4,
    updated: 'Oct 21, 2022',
    topics: ['csharp', 'games', 'platform', 'social', 'streaming'],
    githubUrl: 'https://github.com/zdog10127/DarkShame',
    liveUrl: 'https://darkshame.gg',
    color: 'from-purple-600 to-indigo-600',
    category: 'Backend',
    status: 'completed',
    timeline: '6 meses',
    images: [
      {
        id: '1',
        url: 'https://via.placeholder.com/800x450/8B5CF6/FFFFFF?text=Gaming+Dashboard',
        alt: 'Dashboard gaming',
        caption: 'Painel principal da plataforma',
        type: 'screenshot'
      },
      {
        id: '2',
        url: 'https://via.placeholder.com/800x450/6366F1/FFFFFF?text=Game+Creator',
        alt: 'Criador de jogos',
        caption: 'Ferramenta de criação de jogos',
        type: 'screenshot'
      }
    ],
    techStack: [
      { name: 'C#', icon: '💜', color: '#239120', category: 'backend' },
      { name: 'ASP.NET Core', icon: '🔷', color: '#512BD4', category: 'backend' },
      { name: 'SignalR', icon: '📡', color: '#FF6600', category: 'tool' },
      { name: 'Entity Framework', icon: '🗃️', color: '#512BD4', category: 'database' },
      { name: 'Redis', icon: '🔴', color: '#DC382D', category: 'database' },
      { name: 'Azure', icon: '☁️', color: '#0078D4', category: 'cloud' }
    ],
    challenges: [
      'Arquitetura escalável para milhares de usuários',
      'Sistema de real-time para chat e streaming',
      'Integração com APIs de jogos populares',
      'Sistema de moderação automatizada'
    ],
    learnings: [
      'Desenvolvimento de aplicações real-time em larga escala',
      'Arquitetura de microserviços com .NET',
      'Implementação de sistemas de streaming',
      'DevOps e deploy em Azure'
    ],
    features: [
      'Rede social focada em gaming',
      'Criador de jogos 2D integrado',
      'Sistema de streaming integrado',
      'Chat em tempo real com salas temáticas',
      'Marketplace para assets de jogos',
      'Sistema de conquistas e ranking'
    ]
  },
  {
    id: 'valoriza-platform',
    name: 'Valoriza Recognition Platform',
    description: 'Plataforma empresarial para reconhecimento entre membros de equipe, promovendo cultura organizacional positiva.',
    detailedDescription: 'Sistema completo de reconhecimento corporativo que permite aos funcionários enviar e receber elogios, criar metas de equipe e acompanhar métricas de engajamento. Desenvolvido para melhorar a cultura organizacional.',
    language: 'TypeScript',
    stars: 6,
    forks: 1,
    updated: 'Sep 28, 2022',
    topics: ['typescript', 'team', 'recognition', 'corporate', 'hr'],
    githubUrl: 'https://github.com/zdog10127/Valoriza',
    liveUrl: 'https://valoriza.corp.com',
    color: 'from-green-500 to-teal-600',
    category: 'Full Stack',
    status: 'completed',
    timeline: '4 meses',
    images: [
      {
        id: '1',
        url: 'https://via.placeholder.com/800x450/10B981/FFFFFF?text=Recognition+Feed',
        alt: 'Feed de reconhecimentos',
        caption: 'Timeline principal de elogios e conquistas',
        type: 'screenshot'
      },
      {
        id: '2',
        url: 'https://via.placeholder.com/800x450/0D9488/FFFFFF?text=Analytics+Dashboard',
        alt: 'Dashboard de analytics',
        caption: 'Métricas de engajamento da equipe',
        type: 'screenshot'
      }
    ],
    techStack: [
      { name: 'TypeScript', icon: '⚡', color: '#3178C6', category: 'frontend' },
      { name: 'Next.js', icon: '▲', color: '#000000', category: 'frontend' },
      { name: 'Prisma', icon: '🔺', color: '#2D3748', category: 'database' },
      { name: 'PostgreSQL', icon: '🐘', color: '#336791', category: 'database' },
      { name: 'Vercel', icon: '🔺', color: '#000000', category: 'cloud' }
    ],
    challenges: [
      'Sistema de gamificação envolvente',
      'Dashboard analytics em tempo real',
      'Integração com sistemas de RH existentes',
      'Design focado em experiência do usuário'
    ],
    learnings: [
      'Desenvolvimento de sistemas corporativos',
      'UX design para aplicações internas',
      'Analytics e métricas de engajamento',
      'Integração com APIs de terceiros'
    ],
    features: [
      'Sistema de elogios entre colegas',
      'Programa de pontos e recompensas',
      'Dashboard executivo com métricas',
      'Integração com Slack/Teams',
      'Relatórios personalizáveis',
      'Sistema de badges e conquistas'
    ]
  },
  {
    id: 'happy-social',
    name: 'Happy Social Impact',
    description: 'Aplicação social para conectar pessoas a casas de acolhimento institucional, promovendo solidariedade digital.',
    detailedDescription: 'Plataforma que conecta voluntários a casas de acolhimento infantil, facilitando doações, visitas e acompanhamento. Desenvolvida durante a Next Level Week com foco em impacto social positivo.',
    language: 'TypeScript',
    stars: 11,
    forks: 3,
    updated: 'Oct 24, 2022',
    topics: ['typescript', 'social', 'nextjs', 'charity', 'impact'],
    githubUrl: 'https://github.com/zdog10127/Happy',
    liveUrl: 'https://happy-social.org',
    color: 'from-indigo-500 to-purple-600',
    category: 'Social Impact',
    status: 'completed',
    timeline: '1 mês',
    images: [
      {
        id: '1',
        url: 'https://via.placeholder.com/800x450/6366F1/FFFFFF?text=Happy+Map',
        alt: 'Mapa de orfanatos',
        caption: 'Mapa interativo com casas de acolhimento',
        type: 'screenshot'
      },
      {
        id: '2',
        url: 'https://via.placeholder.com/800x450/8B5CF6/FFFFFF?text=Orphanage+Profile',
        alt: 'Perfil do orfanato',
        caption: 'Página detalhada da instituição',
        type: 'screenshot'
      }
    ],
    techStack: [
      { name: 'TypeScript', icon: '⚡', color: '#3178C6', category: 'frontend' },
      { name: 'React', icon: '⚛️', color: '#61DAFB', category: 'frontend' },
      { name: 'Next.js', icon: '▲', color: '#000000', category: 'frontend' },
      { name: 'Leaflet', icon: '🗺️', color: '#199900', category: 'tool' },
      { name: 'SQLite', icon: '🗄️', color: '#003B57', category: 'database' }
    ],
    challenges: [
      'Integração com mapas interativos',
      'Sistema de agendamento de visitas',
      'Interface acessível para diferentes idades',
      'Validação rigorosa de instituições'
    ],
    learnings: [
      'Desenvolvimento de aplicações com impacto social',
      'Integração com mapas e geolocalização',
      'Design empático e acessível',
      'Validação de dados sensíveis'
    ],
    features: [
      'Mapa interativo de orfanatos',
      'Sistema de cadastro de instituições',
      'Agendamento de visitas',
      'Galeria de fotos das crianças',
      'Sistema de doações online',
      'Comunicação entre voluntários e instituições'
    ]
  }
];

export const getProjectById = (id: string): Project | undefined => {
  return projectsData.find(project => project.id === id);
};

export const getProjectsByCategory = (category: string): Project[] => {
  return projectsData.filter(project => project.category === category);
};

export const getFeaturedProjects = (): Project[] => {
  return projectsData.slice(0, 3);
};