import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Github, ExternalLink, Search, ChevronDown, LayoutGrid, List, Lock } from 'lucide-react';
import ProjectCard from '../projects/ProjectCard';
import ProjectModal from '../projects/ProjectModal';
import { Project } from '../../types/project';
import { projectsData, getFeaturedProjects } from '../../data/projects';
import SlashTitle from '../ui/SlashTitle';
import BrushStroke from '../ui/BrushStroke';

const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filteredProjects, setFilteredProjects] = useState(projectsData);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'updated' | 'stars' | 'name'>('updated');
  const [featuredIndex, setFeaturedIndex] = useState(0);

  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });

  const featuredProjects = getFeaturedProjects();

  useEffect(() => {
    const interval = setInterval(() => {
      setFeaturedIndex((prev) => (prev + 1) % featuredProjects.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [featuredProjects.length]);

  useEffect(() => {
    let filtered = projectsData;

    if (selectedCategory !== 'all') {
      filtered = filtered.filter((project) => project.category.toLowerCase() === selectedCategory.toLowerCase());
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (project) =>
          project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          project.topics.some((topic) => topic.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    filtered = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'stars':
          return b.stars - a.stars;
        case 'name':
          return a.name.localeCompare(b.name);
        case 'updated':
        default:
          return new Date(b.updated).getTime() - new Date(a.updated).getTime();
      }
    });

    setFilteredProjects(filtered);
  }, [selectedCategory, searchTerm, sortBy]);

  const handleOpenModal = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedProject(null), 300);
  };

  const categoryOrder = ['Full Stack', 'Backend', 'Frontend', 'Mobile', 'Game Dev', 'Social Impact'];
  const uniqueCategories = Array.from(new Set(projectsData.map((p) => p.category))).sort(
    (a, b) => categoryOrder.indexOf(a) - categoryOrder.indexOf(b)
  );
  const categories = [
    { key: 'all', label: 'Todos', count: projectsData.length },
    ...uniqueCategories.map((cat) => ({
      key: cat.toLowerCase(),
      label: cat,
      count: projectsData.filter((p) => p.category === cat).length,
    })),
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 100 } },
  };

  const active = featuredProjects[featuredIndex];

  return (
    <section id="projects" className="py-24 px-4 relative p5-grid-bg">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <div className="flex items-center gap-3 mb-3">
            <BrushStroke className="w-14 h-3" />
            <span className="font-accent uppercase tracking-[0.3em] text-p5-red-bright text-sm">Portfolio</span>
          </div>
          <SlashTitle text="PROJETOS" />
          <p className="text-p5-cream/70 mt-4 max-w-2xl font-body">
            Uma coleção dos meus trabalhos — do que está em produção agora ao que já ficou pra trás.
          </p>
        </motion.div>

        {/* Featured spotlight — dossier style */}
        {active && (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mb-16 relative bg-p5-panel border border-white/10 p5-clip overflow-hidden"
          >
            <div className="absolute top-0 left-0 bg-p5-red text-white font-accent uppercase text-xs tracking-widest px-4 py-1.5 p5-clip-tag z-10">
              Em destaque
            </div>
            <div className="p-8 pt-14">
              <div className="flex justify-center gap-2 mb-8">
                {featuredProjects.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setFeaturedIndex(index)}
                    className={`h-1.5 transition-all duration-300 ${
                      index === featuredIndex ? 'w-8 bg-p5-red' : 'w-4 bg-white/20 hover:bg-white/40'
                    }`}
                    aria-label={`Ver destaque ${index + 1}`}
                  />
                ))}
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={featuredIndex}
                  initial={{ x: 40, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -40, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                  className="grid md:grid-cols-2 gap-10 items-center"
                >
                  <div>
                    <div className={`h-1.5 w-16 bg-gradient-to-r ${active.color} mb-4`} />
                    <div className="flex items-center flex-wrap gap-3 mb-3">
                      <h3 className="font-display text-4xl text-p5-white tracking-wide">{active.name}</h3>
                      <span className="px-3 py-1 bg-white/10 text-p5-cream font-accent uppercase text-xs tracking-wide">
                        {active.category}
                      </span>
                      {active.isPrivate && (
                        <span className="flex items-center gap-1 text-p5-gray text-xs font-accent uppercase tracking-wide">
                          <Lock className="w-3 h-3" /> Privado
                        </span>
                      )}
                    </div>
                    <p className="text-p5-cream/80 leading-relaxed mb-6 font-body">{active.detailedDescription}</p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {active.techStack.slice(0, 5).map((tech) => (
                        <span
                          key={tech.name}
                          className="px-3 py-1.5 border border-white/15 text-p5-cream/90 font-accent text-xs uppercase tracking-wide"
                        >
                          {tech.icon} {tech.name}
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <button
                        onClick={() => handleOpenModal(active)}
                        className="bg-p5-red hover:bg-p5-red-bright px-6 py-3 text-white font-accent uppercase tracking-wider text-sm transition-colors p5-clip-btn"
                      >
                        Ver Dossiê
                      </button>
                      {!active.isPrivate && (
                        <a
                          href={active.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-6 py-3 text-white font-accent uppercase tracking-wider text-sm transition-colors"
                        >
                          <Github className="w-4 h-4" /> Código
                        </a>
                      )}
                      {active.liveUrl && (
                        <a
                          href={active.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-6 py-3 text-white font-accent uppercase tracking-wider text-sm transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" /> Demo
                        </a>
                      )}
                    </div>
                  </div>
                  <div className={`relative h-72 md:h-80 bg-gradient-to-br ${active.color} p5-halftone-black overflow-hidden`}>
                    <div className="absolute inset-0 bg-black/55" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                      <span className="font-display text-6xl text-white/90">{active.language}</span>
                      <span className="font-accent uppercase tracking-widest text-sm text-white/70 mt-3">
                        {active.timeline}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mb-10 space-y-5"
        >
          <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
            <div className="flex-1 max-w-md relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-p5-gray" />
              <input
                type="text"
                placeholder="Buscar projetos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-p5-panel border border-white/15 text-white placeholder-p5-gray focus:outline-none focus:border-p5-red transition-colors font-body"
              />
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="appearance-none bg-p5-panel border border-white/15 px-4 py-3 pr-9 text-white focus:outline-none focus:border-p5-red transition-colors cursor-pointer font-accent uppercase text-xs tracking-wider"
                >
                  <option value="updated">Mais Recente</option>
                  <option value="stars">Mais Estrelas</option>
                  <option value="name">Nome A-Z</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-p5-gray pointer-events-none" />
              </div>
              <div className="flex bg-p5-panel border border-white/15">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-3 transition-colors ${viewMode === 'grid' ? 'bg-p5-red text-white' : 'text-p5-gray hover:text-white'}`}
                  aria-label="Grade"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-3 transition-colors ${viewMode === 'list' ? 'bg-p5-red text-white' : 'text-p5-gray hover:text-white'}`}
                  aria-label="Lista"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.key}
                onClick={() => setSelectedCategory(category.key)}
                className={`flex items-center gap-2 px-4 py-2 border font-accent uppercase text-xs tracking-wider transition-colors ${
                  selectedCategory === category.key
                    ? 'bg-p5-red border-p5-red text-white'
                    : 'bg-transparent border-white/15 text-p5-cream/80 hover:border-white/40'
                }`}
              >
                {category.label}
                <span className="text-[10px] bg-black/30 px-1.5 py-0.5">{category.count}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className={viewMode === 'grid' ? 'grid md:grid-cols-2 lg:grid-cols-3 gap-8' : 'space-y-6'}
        >
          <AnimatePresence mode="wait">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.25 }}
              >
                <ProjectCard project={project} index={index} onOpenModal={handleOpenModal} delay={0.05} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-16">
            <div className="text-p5-gray mb-4 font-accent uppercase tracking-wider">
              Nenhum projeto encontrado com os filtros selecionados
            </div>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
              }}
              className="px-6 py-3 bg-p5-red hover:bg-p5-red-bright text-white font-accent uppercase tracking-wider text-sm transition-colors"
            >
              Limpar Filtros
            </button>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mt-16"
        >
          <a
            href="https://github.com/zdog10127?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 bg-p5-red hover:bg-p5-red-bright px-8 py-4 text-white font-accent uppercase tracking-widest text-sm transition-colors p5-clip-btn"
          >
            <Github className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            <span>Explorar todos os projetos no GitHub</span>
            <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>

      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onNavigate={(p) => setSelectedProject(p)}
      />
    </section>
  );
};

export default ProjectsSection;
