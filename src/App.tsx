import React, { useState, useEffect } from 'react';
import { 
  Github, 
  ExternalLink, 
  Mail, 
  Linkedin, 
  Code, 
  Database, 
  Globe, 
  Smartphone, 
  Monitor, 
  Server, 
  ChevronDown, 
  Star, 
  GitFork, 
  Download, 
  Eye, 
  Zap, 
  Cpu, 
  Brain, 
  Rocket, 
  Coffee, 
  Users, 
  Calendar, 
  Shield, 
  Cloud,
  X,
  Play,
  FileText,
  Target,
  Lightbulb,
  CheckCircle,
  Clock,
  Search,
  Grid,
  List,
  Sparkles
} from 'lucide-react';

interface Project {
  id: string;
  name: string;
  description: string;
  detailedDescription: string;
  language: string;
  stars: number;
  forks: number;
  updated: string;
  topics: string[];
  githubUrl: string;
  liveUrl?: string;
  demoUrl?: string;
  color: string;
  category: string;
  status: 'completed' | 'in-progress' | 'planning';
  techStack: string[];
  features: string[];
  timeline: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  size: number;
  color: string;
}

const Portfolio: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isVisible, setIsVisible] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState<Particle[]>([]);
  const [typedText, setTypedText] = useState('');
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const roles = [
    'Full Stack Developer',
    'React Specialist', 
    'TypeScript Expert',
    'Technical Leader',
    'Software Architect',
    'C# Developer'
  ];

  const projectsData: Project[] = [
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
      techStack: ['TypeScript', 'Node.js', 'WebAssembly', 'FFmpeg', 'Redis', 'Docker'],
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
      techStack: ['JavaScript', 'React', 'Node.js', 'MySQL', 'Socket.io'],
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
      techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'React Query'],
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
      techStack: ['C#', 'ASP.NET Core', 'SignalR', 'Entity Framework', 'Redis', 'Azure'],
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
      techStack: ['TypeScript', 'Next.js', 'Prisma', 'PostgreSQL', 'Vercel'],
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
      techStack: ['TypeScript', 'React', 'Next.js', 'Leaflet', 'SQLite'],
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

  const skills = [
    { name: 'React', icon: Monitor, level: 95, color: 'from-cyan-400 to-cyan-600', description: 'Desenvolvimento de SPAs modernas' },
    { name: 'TypeScript', icon: Code, level: 92, color: 'from-blue-400 to-blue-600', description: 'Tipagem estática e código robusto' },
    { name: 'C# & .NET', icon: Server, level: 90, color: 'from-purple-400 to-purple-600', description: 'Backend escalável e performático' },
    { name: 'JavaScript', icon: Globe, level: 88, color: 'from-yellow-400 to-yellow-600', description: 'Fundamentos sólidos e ES6+' },
    { name: 'React Native', icon: Smartphone, level: 85, color: 'from-green-400 to-green-600', description: 'Apps mobile multiplataforma' },
    { name: 'Node.js', icon: Cpu, level: 82, color: 'from-emerald-400 to-emerald-600', description: 'APIs RESTful e microserviços' }
  ];

  const experience = [
    {
      title: 'Software Developer',
      period: '4+ Anos de Experiência',
      description: 'Desenvolvimento de aplicações web e mobile com foco em qualidade e performance',
      icon: Code,
      color: 'from-blue-500 to-purple-500'
    },
    {
      title: 'Technical Leader',
      period: 'Liderança de Equipes',
      description: 'Coordenação de times de desenvolvimento e garantia de entrega de alta qualidade',
      icon: Users,
      color: 'from-green-500 to-teal-500'
    },
    {
      title: 'Software Architect',
      period: 'Arquitetura Limpa',
      description: 'Especialista em Clean Architecture, Microserviços e Tecnologias Cloud',
      icon: Brain,
      color: 'from-purple-500 to-pink-500'
    }
  ];

  const filteredProjects = projectsData.filter(project => {
    const matchesSearch = searchTerm === '' || 
      project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.topics.some(topic => topic.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'all' || 
      project.category.toLowerCase() === selectedCategory.toLowerCase();
    
    return matchesSearch && matchesCategory;
  });

  useEffect(() => {
    const currentRole = roles[currentRoleIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (typedText.length < currentRole.length) {
          setTypedText(currentRole.slice(0, typedText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (typedText.length > 0) {
          setTypedText(typedText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, currentRoleIndex, roles]);

  useEffect(() => {
    setIsVisible(true);
    
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      
      if (Math.random() < 0.1) {
        const newParticle: Particle = {
          x: e.clientX,
          y: e.clientY,
          vx: (Math.random() - 0.5) * 3,
          vy: (Math.random() - 0.5) * 3,
          life: 1,
          size: Math.random() * 2 + 1,
          color: ['#60a5fa', '#a78bfa', '#f472b6', '#34d399'][Math.floor(Math.random() * 4)]
        };
        setParticles(prev => [...prev.slice(-30), newParticle]);
      }
    };

    const animateParticles = () => {
      setParticles(prev => prev.map(particle => ({
        ...particle,
        x: particle.x + particle.vx,
        y: particle.y + particle.vy,
        life: particle.life - 0.01,
        vx: particle.vx * 0.99,
        vy: particle.vy * 0.99
      })).filter(particle => particle.life > 0));
      
      requestAnimationFrame(animateParticles);
    };

    const projectInterval = setInterval(() => {
      setCurrentProjectIndex((prev) => (prev + 1) % Math.min(projectsData.length, 3));
    }, 4000);

    window.addEventListener('mousemove', handleMouseMove);
    animateParticles();
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(projectInterval);
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenModal = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedProject(null), 300);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-500';
      case 'in-progress': return 'bg-yellow-500';
      case 'planning': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed': return 'Concluído';
      case 'in-progress': return 'Em Desenvolvimento';
      case 'planning': return 'Planejamento';
      default: return 'Desconhecido';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none z-10">
        {particles.map((particle, index) => (
          <div
            key={index}
            className="absolute rounded-full"
            style={{
              left: particle.x,
              top: particle.y,
              width: particle.size,
              height: particle.size,
              backgroundColor: particle.color,
              opacity: particle.life,
              transform: 'translate(-50%, -50%)'
            }}
          />
        ))}
      </div>
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-pink-900/20" />
        <div className="absolute inset-0">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white/5 animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${Math.random() * 4 + 1}px`,
                height: `${Math.random() * 4 + 1}px`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${Math.random() * 3 + 2}s`
              }}
            />
          ))}
        </div>
      </div>
      <nav className="fixed top-0 w-full bg-gray-900/80 backdrop-blur-md z-50 border-b border-gray-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Gabriel Teles
            </div>
            <div className="hidden md:flex space-x-8">
              {['home', 'about', 'experience', 'projects', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize transition-colors relative ${
                    activeSection === section ? 'text-blue-400' : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {section}
                  {activeSection === section && (
                    <div className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-blue-400 to-purple-500" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>
      <section id="home" className="min-h-screen flex items-center justify-center px-4 relative z-20">
        <div className="max-w-7xl mx-auto text-center">
          <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Gabriel Teles
            </h1>
            <div className="text-2xl md:text-4xl text-gray-300 mb-2 h-12 flex items-center justify-center">
              <span className="mr-2">🚀</span>
              <span className="font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                {typedText}
              </span>
              <span className="ml-1 w-1 h-8 bg-blue-400 animate-pulse" />
            </div>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed">
              <span className="font-semibold text-white">4+ anos de experiência</span> criando soluções web e mobile inovadoras.
              Especialista em <span className="text-cyan-400 font-semibold">React</span>, 
              <span className="text-blue-400 font-semibold"> TypeScript</span>, 
              <span className="text-purple-400 font-semibold"> C#</span> e 
              <span className="text-green-400 font-semibold"> .NET</span>
            </p>
            <div className="flex justify-center space-x-6 mb-12">
              <a 
                href="https://github.com/zdog10127" 
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center space-x-2 bg-gray-800/80 hover:bg-gray-700 px-6 py-3 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg border border-gray-700 hover:border-gray-600"
              >
                <Github className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                <span>GitHub</span>
              </a>
              <button 
                onClick={() => scrollToSection('contact')}
                className="group flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 px-6 py-3 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
              >
                <Mail className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                <span>Contato</span>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
              {experience.map((exp, index) => (
                <div 
                  key={exp.title}
                  className="group bg-gray-800/60 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl"
                  style={{ transitionDelay: `${index * 200}ms` }}
                >
                  <div className="flex items-start">
                    <div className={`p-4 rounded-lg bg-gradient-to-r ${exp.color} mr-4 group-hover:scale-110 transition-transform duration-300`}>
                      <exp.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-1">{exp.title}</h3>
                      <p className="text-gray-400 text-sm mb-3 font-medium">{exp.period}</p>
                      <p className="text-gray-300 leading-relaxed">{exp.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="animate-bounce">
            <ChevronDown className="w-8 h-8 text-gray-400 mx-auto" />
          </div>
        </div>
      </section>
      <section id="about" className="py-20 px-4 relative z-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Sobre Mim
          </h2>
          <div className="grid md:grid-cols-2 gap-16 items-start mb-16">
            <div className="space-y-6">
              <div className="bg-gray-800/60 backdrop-blur-sm rounded-xl p-8 border border-gray-700/50">
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                  <Rocket className="w-6 h-6 mr-3 text-blue-400" />
                  Experiência Profissional
                </h3>
                <p className="text-lg text-gray-300 leading-relaxed mb-4">
                  <span className="font-semibold text-white">Software Developer</span> com mais de 4 anos de experiência 
                  construindo aplicações web e mobile. Apaixonado por criar interfaces intuitivas e soluções backend robustas.
                </p>
                <p className="text-lg text-gray-300 leading-relaxed">
                  Tenho experiência liderando times de desenvolvimento e garantindo entregas de alta qualidade. 
                  Sempre busco aprender sobre <span className="text-blue-400 font-semibold">Clean Architecture</span>, 
                  <span className="text-purple-400 font-semibold"> Microserviços</span> e 
                  <span className="text-green-400 font-semibold"> Tecnologias Cloud</span>.
                </p>
              </div>
              <div className="bg-gray-800/60 backdrop-blur-sm rounded-xl p-8 border border-gray-700/50">
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                  <Brain className="w-6 h-6 mr-3 text-purple-400" />
                  Foco Atual
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center text-gray-300">
                    <Zap className="w-4 h-4 mr-3 text-yellow-400" />
                    <span>Trabalhando com React, TypeScript, C# e .NET</span>
                  </div>
                  <div className="flex items-center text-gray-300">
                    <Cpu className="w-4 h-4 mr-3 text-blue-400" />
                    <span>Estudando Clean Architecture e Microserviços</span>
                  </div>
                  <div className="flex items-center text-gray-300">
                    <Cloud className="w-4 h-4 mr-3 text-green-400" />
                    <span>Explorando Tecnologias Cloud</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-4">
                <span className="px-4 py-2 bg-blue-600/20 text-blue-400 rounded-lg border border-blue-600/30 font-medium">
                  Full Stack Developer
                </span>
                <span className="px-4 py-2 bg-purple-600/20 text-purple-400 rounded-lg border border-purple-600/30 font-medium">
                  Technical Leader
                </span>
                <span className="px-4 py-2 bg-green-600/20 text-green-400 rounded-lg border border-green-600/30 font-medium">
                  Software Architect
                </span>
              </div>
            </div>
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white mb-8 flex items-center">
                <Code className="w-6 h-6 mr-3 text-cyan-400" />
                Stack Tecnológica
              </h3>
              <div className="grid gap-6">
                {skills.map((skill, index) => (
                  <div 
                    key={skill.name}
                    className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:border-gray-600"
                  >
                    <div className="flex items-center mb-4">
                      <div className={`p-3 rounded-lg bg-gradient-to-r ${skill.color} mr-4`}>
                        <skill.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white">{skill.name}</h3>
                        <p className="text-gray-400 text-sm">{skill.description}</p>
                      </div>
                    </div>
                    
                    <div className="mb-2 flex justify-between items-center">
                      <span className="text-gray-300 font-medium">Proficiência</span>
                      <span className="text-white font-bold">{skill.level}%</span>
                    </div>
                    
                    <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                      <div 
                        className={`h-3 rounded-full bg-gradient-to-r ${skill.color} transition-all duration-1000 ease-out relative`}
                        style={{ width: `${skill.level}%` }}
                      >
                        <div className="absolute inset-0 bg-white/20 animate-pulse" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="experience" className="py-20 px-4 bg-gray-900/50 relative z-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Experiência & Expertise
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {[
              { value: '4+', label: 'Anos de Experiência', color: 'text-blue-400' },
              { value: '20+', label: 'Projetos Concluídos', color: 'text-green-400' },
              { value: '10+', label: 'Tecnologias Dominadas', color: 'text-purple-400' },
              { value: '100%', label: 'Projetos Entregues', color: 'text-pink-400' }
            ].map((stat, index) => (
              <div 
                key={stat.label}
                className="bg-gray-800/60 backdrop-blur-sm rounded-xl p-8 text-center border border-gray-700/50 hover:border-blue-500/50 transition-all duration-300 transform hover:scale-105"
              >
                <div className={`text-4xl font-bold ${stat.color} mb-2`}>
                  {stat.value}
                </div>
                <div className="text-gray-300 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50">
            <h3 className="text-2xl font-bold text-white mb-8 text-center">
              💬 Pergunte-me sobre
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { icon: Users, title: 'Full Stack Development', desc: 'Desenvolvimento completo de aplicações web e mobile', color: 'blue' },
                { icon: Shield, title: 'Technical Leadership', desc: 'Liderança técnica e coordenação de equipes', color: 'purple' },
                { icon: Brain, title: 'Software Architecture', desc: 'Arquitetura de software e boas práticas', color: 'green' }
              ].map((item, index) => (
                <div 
                  key={item.title}
                  className="text-center p-6 bg-gray-700/30 rounded-xl border border-gray-600/30 hover:border-blue-500/50 transition-all duration-300"
                >
                  <item.icon className="w-8 h-8 text-blue-400 mx-auto mb-3" />
                  <h4 className="text-white font-semibold mb-2">{item.title}</h4>
                  <p className="text-gray-400 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section id="projects" className="py-20 px-4 relative z-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Projetos em Destaque
          </h2>
          <div className="mb-16 bg-gray-800/40 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-white mb-2 flex items-center justify-center">
                <Sparkles className="w-6 h-6 mr-2 text-yellow-400" />
                Projeto em Destaque
              </h3>
              <div className="flex justify-center space-x-2">
                {projectsData.slice(0, 3).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentProjectIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentProjectIndex 
                        ? 'bg-blue-400 scale-110' 
                        : 'bg-gray-600 hover:bg-gray-500'
                    }`}
                  />
                ))}
              </div>
            </div>
            <div className="overflow-hidden rounded-xl">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="space-y-6">
                  <div>
                    <div className={`h-2 w-20 rounded-xl bg-gradient-to-r ${projectsData[currentProjectIndex]?.color} mb-4`} />
                    <div className="flex items-center space-x-3 mb-3">
                      <h4 className="text-3xl font-bold text-white">
                        {projectsData[currentProjectIndex]?.name}
                      </h4>
                      <span className="px-3 py-1 bg-gray-700/50 text-gray-300 rounded-lg text-sm">
                        {projectsData[currentProjectIndex]?.category}
                      </span>
                    </div>
                    <p className="text-xl text-gray-300 leading-relaxed mb-6">
                      {projectsData[currentProjectIndex]?.detailedDescription}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {projectsData[currentProjectIndex]?.techStack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="px-4 py-2 bg-gray-700/70 text-gray-300 rounded-full text-sm font-medium border border-gray-600/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex space-x-4">
                    <button
                      onClick={() => handleOpenModal(projectsData[currentProjectIndex])}
                      className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 px-6 py-3 rounded-lg transition-all duration-300"
                    >
                      <span>Ver Detalhes</span>
                    </button>
                    <a
                      href={projectsData[currentProjectIndex]?.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 bg-gray-700 hover:bg-gray-600 px-6 py-3 rounded-lg transition-colors"
                    >
                      <Github className="w-5 h-5" />
                      <span>Código</span>
                    </a>
                  </div>
                </div>
                <div className="relative">
                  <div className={`w-full h-64 rounded-xl bg-gradient-to-br ${projectsData[currentProjectIndex]?.color} opacity-20 flex items-center justify-center`}>
                    <div className="text-center">
                      <Code className="w-16 h-16 text-white/60 mx-auto mb-4" />
                      <div className="text-white/80 font-semibold text-lg">{projectsData[currentProjectIndex]?.language}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="mb-8 space-y-4">
            <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
              <div className="flex-1 max-w-md">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Buscar projetos..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-gray-800/60 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              {[
                { key: 'all', label: 'Todos', count: projectsData.length },
                { key: 'frontend', label: 'Frontend', count: projectsData.filter(p => p.category === 'Frontend').length },
                { key: 'backend', label: 'Backend', count: projectsData.filter(p => p.category === 'Backend').length },
                { key: 'full stack', label: 'Full Stack', count: projectsData.filter(p => p.category === 'Full Stack').length }
              ].map((category) => (
                <button
                  key={category.key}
                  onClick={() => setSelectedCategory(category.key)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg border transition-all duration-300 ${
                    selectedCategory === category.key
                      ? 'bg-blue-600 border-blue-500 text-white'
                      : 'bg-gray-800/60 border-gray-700 text-gray-300 hover:border-gray-600 hover:bg-gray-700/60'
                  }`}
                >
                  <span className="font-medium">{category.label}</span>
                  <span className="text-xs bg-gray-700 px-2 py-1 rounded-full">
                    {category.count}
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                className="group bg-gray-800/60 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:border-gray-600 cursor-pointer"
                onClick={() => handleOpenModal(project)}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className={`h-1 w-full rounded-t-xl bg-gradient-to-r ${project.color} mb-4 transition-all duration-300 group-hover:h-2`} />
                
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center">
                    <h3 className="text-xl font-bold text-white mr-3 group-hover:text-blue-400 transition-colors">{project.name}</h3>
                    <span className="px-2 py-1 bg-gray-700/50 text-gray-300 rounded text-xs font-medium">
                      {project.category}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    {project.stars > 0 && (
                      <div className="flex items-center text-yellow-400">
                        <Star className="w-4 h-4 mr-1" />
                        <span className="text-sm">{project.stars}</span>
                      </div>
                    )}
                    {project.forks > 0 && (
                      <div className="flex items-center text-gray-400">
                        <GitFork className="w-4 h-4 mr-1" />
                        <span className="text-sm">{project.forks}</span>
                      </div>
                    )}
                  </div>
                </div>
                <p className="text-gray-300 mb-4 leading-relaxed line-clamp-3">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.topics.slice(0, 4).map((topic) => (
                    <span key={topic} className="px-3 py-1 bg-gray-700/70 text-gray-300 rounded-full text-sm hover:bg-gray-600/70 transition-colors">
                      #{topic}
                    </span>
                  ))}
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center">
                    <div className={`w-3 h-3 rounded-full mr-2 ${
                      project.language === 'TypeScript' ? 'bg-blue-500' :
                      project.language === 'JavaScript' ? 'bg-yellow-500' :
                      project.language === 'C#' ? 'bg-purple-500' :
                      'bg-gray-500'
                    }`} />
                    <span className="text-gray-400 text-sm font-medium">{project.language}</span>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(project.githubUrl, '_blank');
                      }}
                      className="p-2 bg-gray-700/70 rounded-lg hover:bg-gray-600 transition-all duration-300 hover:scale-110"
                    >
                      <Github className="w-4 h-4 text-white" />
                    </button>
                    {project.liveUrl && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          window.open(project.liveUrl, '_blank');
                        }}
                        className="p-2 bg-blue-600 rounded-lg hover:bg-blue-500 transition-all duration-300 hover:scale-110"
                      >
                        <ExternalLink className="w-4 h-4 text-white" />
                      </button>
                    )}
                  </div>
                </div>
                <div className="mt-3 text-xs text-gray-500 flex items-center justify-between">
                  <div className="flex items-center">
                    <Calendar className="w-3 h-3 mr-1" />
                    Atualizado em {project.updated}
                  </div>
                  <div className="flex items-center text-blue-400 font-medium">
                    <Eye className="w-3 h-3 mr-1" />
                    Ver detalhes
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center">
            <a 
              href="https://github.com/zdog10127?tab=repositories"
              target="_blank"
              rel="noopener noreferrer" 
              className="group inline-flex items-center space-x-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl text-white font-semibold text-lg"
            >
              <Github className="w-6 h-6 group-hover:rotate-12 transition-transform" />
              <span>Explorar Todos os Projetos no GitHub</span>
              <ExternalLink className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </section>
      <section id="contact" className="py-20 px-4 bg-gray-900/50 relative z-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Vamos Construir Algo Incrível Juntos
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Estou sempre aberto a novas oportunidades e projetos desafiadores. 
              Se você tem uma ideia interessante ou quer colaborar, vamos conversar!
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {[
              { icon: Github, title: 'GitHub', desc: 'Explore meus repositórios', href: 'https://github.com/zdog10127' },
              { icon: Mail, title: 'Email', desc: 'Vamos conversar por email', href: 'mailto:gabrieltelessantos48@gmail.com' },
              { icon: Linkedin, title: 'LinkedIn', desc: 'Conecte-se profissionalmente', href: 'https://www.linkedin.com/in/gabriel-teles-76a486161' },
              { icon: Download, title: 'Currículo', desc: 'Download do meu CV', href: '/resume.pdf' }
            ].map((contact, index) => (
              <a 
                key={contact.title}
                href={contact.href}
                target={contact.href.startsWith('http') ? '_blank' : '_self'}
                rel={contact.href.startsWith('http') ? 'noopener noreferrer' : ''}
                className="group bg-gray-800/60 backdrop-blur-sm hover:bg-gray-700/70 p-8 rounded-xl transition-all duration-300 border border-gray-700/50 hover:border-blue-500/50 hover:shadow-2xl block transform hover:scale-105"
              >
                <contact.icon className="w-12 h-12 text-blue-400 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold text-white mb-2 text-center">{contact.title}</h3>
                <p className="text-gray-400 text-center">{contact.desc}</p>
              </a>
            ))}
          </div>
          <div className="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 text-center">
            <Coffee className="w-16 h-16 text-yellow-400 mx-auto mb-6" />
            <h3 className="text-2xl font-bold text-white mb-4">Que tal um café? ☕</h3>
            <p className="text-lg text-gray-300 mb-6 max-w-2xl mx-auto">
              Adoro discutir tecnologia, arquitetura de software e novos projetos. 
              Se você está procurando um desenvolvedor apaixonado e experiente, vamos conversar!
            </p>
            <div className="flex justify-center space-x-4">
              <span className="px-4 py-2 bg-green-600/20 text-green-400 rounded-lg border border-green-600/30">
                ✅ Disponível para novos projetos
              </span>
              <span className="px-4 py-2 bg-blue-600/20 text-blue-400 rounded-lg border border-blue-600/30">
                🌎 Trabalho remoto
              </span>
            </div>
          </div>
        </div>
      </section>
      <footer className="py-8 px-4 border-t border-gray-700/50 bg-gray-900/80 backdrop-blur-sm relative z-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-2">
                Gabriel Teles
              </div>
              <p className="text-gray-400">Full Stack Developer & Software Architect</p>
            </div>
            <div className="flex items-center space-x-6">
              <a href="https://github.com/zdog10127" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/in/gabriel-teles-76a486161" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="mailto:gabrieltelessantos48@gmail.com" className="text-gray-400 hover:text-white transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
          <div className="border-t border-gray-700/50 mt-8 pt-8 text-center">
            <p className="text-gray-400">
              © 2025 Gabriel Teles. Desenvolvido com ❤️ usando React + TypeScript
            </p>
            <p className="text-gray-500 text-sm mt-2">
              "Code is poetry, and every bug is just a misplaced metaphor." ✨
            </p>
          </div>
        </div>
      </footer>
      {isModalOpen && selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="relative w-full max-w-4xl max-h-[90vh] bg-gray-900 rounded-2xl border border-gray-700 overflow-hidden">
            <div className={`h-3 bg-gradient-to-r ${selectedProject.color}`} />
            <button
              onClick={handleCloseModal}
              className="absolute top-4 right-4 p-2 bg-gray-800/80 backdrop-blur-sm rounded-lg border border-gray-600 hover:bg-gray-700 transition-colors z-10"
            >
              <X className="w-5 h-5 text-white" />
            </button>
            <div className="p-8 overflow-y-auto max-h-[calc(90vh-12px)]">
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-3xl font-bold text-white">{selectedProject.name}</h2>
                  <div className="flex items-center space-x-4">
                    {selectedProject.stars > 0 && (
                      <div className="flex items-center text-yellow-400">
                        <Star className="w-5 h-5 mr-1" />
                        <span className="font-medium">{selectedProject.stars}</span>
                      </div>
                    )}
                    {selectedProject.forks > 0 && (
                      <div className="flex items-center text-gray-400">
                        <GitFork className="w-5 h-5 mr-1" />
                        <span>{selectedProject.forks}</span>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className={`px-3 py-1 rounded-lg text-sm font-medium bg-gradient-to-r ${selectedProject.color} text-white`}>
                    {selectedProject.category}
                  </span>
                  <span className={`px-3 py-1 rounded-lg text-sm font-medium border ${
                    selectedProject.status === 'completed' ? 'bg-green-500/20 border-green-500/50 text-green-400' :
                    selectedProject.status === 'in-progress' ? 'bg-yellow-500/20 border-yellow-500/50 text-yellow-400' :
                    'bg-blue-500/20 border-blue-500/50 text-blue-400'
                  }`}>
                    {getStatusText(selectedProject.status)}
                  </span>
                </div>
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                  {selectedProject.detailedDescription}
                </p>
                <div className="flex flex-wrap gap-3 mb-8">
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg transition-colors"
                  >
                    <Github className="w-5 h-5" />
                    <span>Código</span>
                  </a>
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg transition-colors"
                    >
                      <ExternalLink className="w-5 h-5" />
                      <span>Demo Live</span>
                    </a>
                  )}
                  {selectedProject.demoUrl && (
                    <a
                      href={selectedProject.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 bg-green-600 hover:bg-green-500 px-4 py-2 rounded-lg transition-colors"
                    >
                      <Play className="w-5 h-5" />
                      <span>Video Demo</span>
                    </a>
                  )}
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-semibold text-white mb-4 flex items-center">
                    <Code className="w-5 h-5 mr-2 text-blue-400" />
                    Stack Tecnológica
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    {selectedProject.techStack.map((tech) => (
                      <div
                        key={tech}
                        className="flex items-center space-x-3 bg-gray-800/50 rounded-lg p-3 border border-gray-700"
                      >
                        <span className="text-2xl">⚡</span>
                        <div>
                          <div className="text-white font-medium">{tech}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white mb-4 flex items-center">
                    <CheckCircle className="w-5 h-5 mr-2 text-green-400" />
                    Funcionalidades
                  </h4>
                  <div className="space-y-3">
                    {selectedProject.features.map((feature, index) => (
                      <div
                        key={index}
                        className="flex items-start space-x-3 bg-gray-800/50 rounded-lg p-3"
                      >
                        <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="mt-8">
                <h4 className="text-lg font-semibold text-white mb-4 flex items-center">
                  <Clock className="w-5 h-5 mr-2 text-blue-400" />
                  Informações do Projeto
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-gray-800/50 rounded-lg p-4">
                    <div className="text-gray-400 text-sm">Duração</div>
                    <div className="text-white font-medium">{selectedProject.timeline}</div>
                  </div>
                  <div className="bg-gray-800/50 rounded-lg p-4">
                    <div className="text-gray-400 text-sm">Linguagem</div>
                    <div className="text-white font-medium">{selectedProject.language}</div>
                  </div>
                  <div className="bg-gray-800/50 rounded-lg p-4">
                    <div className="text-gray-400 text-sm">Última Atualização</div>
                    <div className="text-white font-medium">{selectedProject.updated}</div>
                  </div>
                  <div className="bg-gray-800/50 rounded-lg p-4">
                    <div className="text-gray-400 text-sm">Status</div>
                    <div className="text-white font-medium">{getStatusText(selectedProject.status)}</div>
                  </div>
                </div>
              </div>
              <div className="mt-8">
                <h4 className="text-lg font-semibold text-white mb-4">Topics</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.topics.map((topic) => (
                    <span
                      key={topic}
                      className="px-3 py-1 bg-gray-700/70 text-gray-300 rounded-full text-sm hover:bg-gray-600/70 transition-colors"
                    >
                      #{topic}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Portfolio;