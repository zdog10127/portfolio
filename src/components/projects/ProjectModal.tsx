import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { createPortal } from 'react-dom';
import {
  X,
  Github,
  ExternalLink,
  FileText,
  Star,
  GitFork,
  Calendar,
  Target,
  Lightbulb,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Lock,
  Layers,
} from 'lucide-react';
import { Project } from '../../types/project';
import { projectsData } from '../../data/projects';

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
  onNavigate?: (project: Project) => void;
}

const statusLabel: Record<Project['status'], string> = {
  completed: 'Concluído',
  'in-progress': 'Em Desenvolvimento',
  planning: 'Planejamento',
};

const tabs = [
  { key: 'overview', label: 'Visão Geral', icon: Target },
  { key: 'tech', label: 'Tecnologias', icon: Layers },
  { key: 'challenges', label: 'Desafios', icon: Lightbulb },
  { key: 'features', label: 'Features', icon: CheckCircle },
] as const;

type TabKey = (typeof tabs)[number]['key'];

const ProjectModal: React.FC<ProjectModalProps> = ({ project, isOpen, onClose, onNavigate }) => {
  const [activeTab, setActiveTab] = useState<TabKey>('overview');

  const currentProjectIndex = project ? projectsData.findIndex((p) => p.id === project.id) : -1;
  const canNavigatePrev = currentProjectIndex > 0;
  const canNavigateNext = currentProjectIndex >= 0 && currentProjectIndex < projectsData.length - 1;

  const navigateProject = (direction: 'prev' | 'next') => {
    if (!project || !onNavigate) return;
    const newIndex = direction === 'prev' ? currentProjectIndex - 1 : currentProjectIndex + 1;
    if (newIndex >= 0 && newIndex < projectsData.length) {
      onNavigate(projectsData[newIndex]);
    }
  };

  useEffect(() => {
    if (project) setActiveTab('overview');
  }, [project]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') navigateProject('prev');
      if (e.key === 'ArrowRight') navigateProject('next');
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, currentProjectIndex]);

  if (!project || !isOpen) return null;

  const initials = project.name
    .split(' ')
    .filter((w) => /[a-zA-ZÀ-ÿ0-9]/.test(w[0]))
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

  const modalContent = (
    <AnimatePresence mode="wait">
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-6 bg-black/85 backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 24 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 24 }}
            transition={{ type: 'spring', duration: 0.45 }}
            className="relative w-full max-w-6xl max-h-[92vh] bg-p5-ink border border-white/10 overflow-hidden"
          >
            <div className={`relative h-2 bg-gradient-to-r ${project.color} overflow-hidden`}>
              <motion.div
                className="absolute inset-0 bg-white/25"
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              />
            </div>

            <div className="absolute top-5 left-5 right-5 flex justify-between items-center z-20">
              <div className="flex items-center gap-2">
                {canNavigatePrev && (
                  <button
                    onClick={() => navigateProject('prev')}
                    className="p-2 bg-p5-black/80 border border-white/15 hover:bg-p5-red transition-colors"
                    aria-label="Projeto anterior"
                  >
                    <ChevronLeft className="w-5 h-5 text-white" />
                  </button>
                )}
                {canNavigateNext && (
                  <button
                    onClick={() => navigateProject('next')}
                    className="p-2 bg-p5-black/80 border border-white/15 hover:bg-p5-red transition-colors"
                    aria-label="Próximo projeto"
                  >
                    <ChevronRight className="w-5 h-5 text-white" />
                  </button>
                )}
              </div>
              <button
                onClick={onClose}
                className="p-2 bg-p5-black/80 border border-white/15 hover:bg-p5-red transition-colors"
                aria-label="Fechar"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            <div className="flex flex-col lg:flex-row max-h-[calc(92vh-8px)] overflow-hidden">
              {/* Dossier portrait panel */}
              <div className="lg:w-[38%] shrink-0 relative p-6 pt-20 bg-p5-panel border-b lg:border-b-0 lg:border-r border-white/10 overflow-y-auto">
                <div
                  className={`relative aspect-[4/5] lg:aspect-auto lg:h-[340px] w-full bg-gradient-to-br ${project.color} p5-halftone-black overflow-hidden`}
                >
                  <div className="absolute inset-0 bg-black/55" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display text-[6rem] md:text-[7rem] text-p5-white/90 leading-none select-none">
                      {initials}
                    </span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 to-transparent">
                    <p className="font-accent uppercase tracking-widest text-xs text-p5-white/80">
                      Dossiê do projeto
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <span className="font-accent uppercase text-xs tracking-wider text-p5-gray">Status</span>
                    <span className="font-accent uppercase text-xs tracking-wider text-p5-white">{statusLabel[project.status]}</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <span className="font-accent uppercase text-xs tracking-wider text-p5-gray">Linguagem</span>
                    <span className="font-accent uppercase text-xs tracking-wider text-p5-white">{project.language}</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <span className="font-accent uppercase text-xs tracking-wider text-p5-gray">Linha do tempo</span>
                    <span className="font-accent text-xs tracking-wider text-p5-white text-right">{project.timeline}</span>
                  </div>
                  <div className="flex items-center justify-between pb-2">
                    <span className="font-accent uppercase text-xs tracking-wider text-p5-gray">Atualizado</span>
                    <span className="font-accent uppercase text-xs tracking-wider text-p5-white flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> {project.updated}
                    </span>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  {project.isPrivate ? (
                    <span className="flex items-center gap-2 bg-white/5 border border-white/15 px-4 py-2 font-accent uppercase text-xs tracking-wider text-p5-gray">
                      <Lock className="w-4 h-4" /> Repositório privado
                    </span>
                  ) : (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-white/10 hover:bg-p5-red px-4 py-2 font-accent uppercase text-xs tracking-wider text-white transition-colors"
                    >
                      <Github className="w-4 h-4" /> Código
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-p5-red hover:bg-p5-red-bright px-4 py-2 font-accent uppercase text-xs tracking-wider text-white transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" /> Ver ao vivo
                    </a>
                  )}
                  {project.documentationUrl && (
                    <a
                      href={project.documentationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 font-accent uppercase text-xs tracking-wider text-white transition-colors"
                    >
                      <FileText className="w-4 h-4" /> Docs
                    </a>
                  )}
                </div>
              </div>

              {/* Content panel */}
              <div className="flex-1 p-6 pt-20 lg:pt-20 overflow-y-auto">
                <div className="mb-6">
                  <div className="flex items-center justify-between gap-3 mb-3 flex-wrap">
                    <h2 className="font-display text-4xl md:text-5xl text-p5-white leading-none tracking-wide">
                      {project.name}
                    </h2>
                    <div className="flex items-center gap-4">
                      {project.stars > 0 && (
                        <span className="flex items-center text-yellow-400 text-sm">
                          <Star className="w-4 h-4 mr-1" /> {project.stars}
                        </span>
                      )}
                      {project.forks > 0 && (
                        <span className="flex items-center text-p5-gray text-sm">
                          <GitFork className="w-4 h-4 mr-1" /> {project.forks}
                        </span>
                      )}
                    </div>
                  </div>
                  <span className="inline-block bg-p5-red text-white font-accent uppercase text-xs tracking-wider px-3 py-1 p5-clip-tag mb-4">
                    {project.category}
                  </span>
                  <p className="text-p5-cream/85 leading-relaxed font-body">{project.detailedDescription}</p>
                </div>

                <div className="mb-6 flex gap-1 border-b border-white/10 overflow-x-auto">
                  {tabs.map(({ key, label, icon: Icon }) => (
                    <button
                      key={key}
                      onClick={() => setActiveTab(key)}
                      className={`flex items-center gap-2 px-4 py-2.5 font-accent uppercase text-xs tracking-wider whitespace-nowrap transition-colors border-b-2 ${
                        activeTab === key
                          ? 'text-p5-white border-p5-red'
                          : 'text-p5-gray border-transparent hover:text-white'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {label}
                    </button>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                  >
                    {activeTab === 'overview' && (
                      <div>
                        <h4 className="font-display text-xl text-p5-white mb-3 tracking-wide">Topics</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.topics.map((topic) => (
                            <span
                              key={topic}
                              className="px-3 py-1 border border-white/15 text-p5-cream/80 font-accent text-xs uppercase tracking-wide"
                            >
                              #{topic}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeTab === 'tech' && (
                      <div>
                        <h4 className="font-display text-xl text-p5-white mb-4 tracking-wide">Stack Tecnológica</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {project.techStack.map((tech) => (
                            <div
                              key={tech.name}
                              className="flex items-center gap-3 bg-white/5 border border-white/10 p-3 hover:border-p5-red/60 transition-colors"
                            >
                              <span className="text-2xl leading-none">{tech.icon}</span>
                              <div>
                                <div className="text-white font-medium text-sm">{tech.name}</div>
                                <div className="text-p5-gray text-xs uppercase tracking-wide font-accent">{tech.category}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeTab === 'challenges' && (
                      <div className="space-y-6">
                        <div>
                          <h5 className="font-display text-lg text-p5-red-bright mb-3 flex items-center gap-2 tracking-wide">
                            <Target className="w-4 h-4" /> Principais Desafios
                          </h5>
                          <ul className="space-y-2">
                            {project.challenges.map((challenge, index) => (
                              <li key={index} className="flex items-start gap-3 text-p5-cream/85 text-sm">
                                <span className="w-1.5 h-1.5 bg-p5-red-bright mt-2 flex-shrink-0" />
                                <span>{challenge}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h5 className="font-display text-lg text-emerald-400 mb-3 flex items-center gap-2 tracking-wide">
                            <Lightbulb className="w-4 h-4" /> Principais Aprendizados
                          </h5>
                          <ul className="space-y-2">
                            {project.learnings.map((learning, index) => (
                              <li key={index} className="flex items-start gap-3 text-p5-cream/85 text-sm">
                                <span className="w-1.5 h-1.5 bg-emerald-400 mt-2 flex-shrink-0" />
                                <span>{learning}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}

                    {activeTab === 'features' && (
                      <div>
                        <h4 className="font-display text-xl text-p5-white mb-4 tracking-wide">Funcionalidades</h4>
                        <div className="grid gap-2.5">
                          {project.features.map((feature, index) => (
                            <div key={index} className="flex items-start gap-3 bg-white/5 border border-white/10 p-3">
                              <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                              <span className="text-p5-cream/85 text-sm">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return createPortal(modalContent, document.body);
};

export default ProjectModal;
