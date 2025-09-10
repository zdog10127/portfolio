import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { createPortal } from 'react-dom';
import { 
  X, 
  Github, 
  ExternalLink, 
  Play, 
  FileText,
  Star, 
  GitFork,
  Calendar,
  Clock,
  Target,
  Lightbulb,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Download
} from 'lucide-react';
import { Project } from '../../types/project';
import { projectsData } from '../../data/projects';

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, isOpen, onClose }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isImageFullscreen, setIsImageFullscreen] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'tech' | 'challenges' | 'features'>('overview');

  const currentProjectIndex = project ? projectsData.findIndex(p => p.id === project.id) : -1;
  const canNavigatePrev = currentProjectIndex > 0;
  const canNavigateNext = currentProjectIndex < projectsData.length - 1;

  const navigateProject = (direction: 'prev' | 'next') => {
    if (!project) return;
    
    const newIndex = direction === 'prev' 
      ? currentProjectIndex - 1 
      : currentProjectIndex + 1;
    
    if (newIndex >= 0 && newIndex < projectsData.length) {
      const newProject = projectsData[newIndex];
      onClose();
    }
  };

  useEffect(() => {
    if (project) {
      setCurrentImageIndex(0);
      setIsImageFullscreen(false);
      setActiveTab('overview');
    }
  }, [project]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      
      switch (e.key) {
        case 'Escape':
          if (isImageFullscreen) {
            setIsImageFullscreen(false);
          } else {
            onClose();
          }
          break;
        case 'ArrowLeft':
          if (project?.images && currentImageIndex > 0) {
            setCurrentImageIndex(prev => prev - 1);
          }
          break;
        case 'ArrowRight':
          if (project?.images && currentImageIndex < project.images.length - 1) {
            setCurrentImageIndex(prev => prev + 1);
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentImageIndex, project, isImageFullscreen, onClose]);

  if (!project || !isOpen) return null;

  const modalContent = (
    <AnimatePresence mode="wait">
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-6xl max-h-[90vh] bg-gray-900 rounded-2xl border border-gray-700 overflow-hidden"
          >
            <div className={`relative h-3 bg-gradient-to-r ${project.color}`}>
              <motion.div
                className="absolute inset-0 bg-white/20"
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />
            </div>
            <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-10">
              <div className="flex items-center space-x-2">
                {canNavigatePrev && (
                  <motion.button
                    onClick={() => navigateProject('prev')}
                    className="p-2 bg-gray-800/80 backdrop-blur-sm rounded-lg border border-gray-600 hover:bg-gray-700 transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <ChevronLeft className="w-5 h-5 text-white" />
                  </motion.button>
                )}
                {canNavigateNext && (
                  <motion.button
                    onClick={() => navigateProject('next')}
                    className="p-2 bg-gray-800/80 backdrop-blur-sm rounded-lg border border-gray-600 hover:bg-gray-700 transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <ChevronRight className="w-5 h-5 text-white" />
                  </motion.button>
                )}
              </div>
              <motion.button
                onClick={onClose}
                className="p-2 bg-gray-800/80 backdrop-blur-sm rounded-lg border border-gray-600 hover:bg-gray-700 transition-colors"
                whileHover={{ scale: 1.05, rotate: 90 }}
                whileTap={{ scale: 0.95 }}
              >
                <X className="w-5 h-5 text-white" />
              </motion.button>
            </div>
            <div className="flex flex-col lg:flex-row h-full max-h-[calc(90vh-12px)]">
              <div className="lg:w-1/2 p-6 pt-16">
                <div className="relative">
                  <motion.div
                    className="relative aspect-video rounded-xl overflow-hidden bg-gray-800 cursor-pointer"
                    whileHover={{ scale: 1.02 }}
                    onClick={() => setIsImageFullscreen(true)}
                  >
                    <img
                      src={project.images[currentImageIndex]?.url}
                      alt={project.images[currentImageIndex]?.alt}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <p className="text-white font-medium">
                        {project.images[currentImageIndex]?.caption}
                      </p>
                    </div>
                    <div className="absolute top-4 right-4">
                      <motion.button
                        className="p-2 bg-black/50 backdrop-blur-sm rounded-lg"
                        whileHover={{ scale: 1.1 }}
                      >
                        <Maximize2 className="w-4 h-4 text-white" />
                      </motion.button>
                    </div>
                  </motion.div>
                  {project.images.length > 1 && (
                    <div className="flex justify-center mt-4 space-x-2">
                      {project.images.map((_, index) => (
                        <motion.button
                          key={index}
                          onClick={() => setCurrentImageIndex(index)}
                          className={`w-3 h-3 rounded-full transition-colors ${
                            index === currentImageIndex ? 'bg-blue-500' : 'bg-gray-600'
                          }`}
                          whileHover={{ scale: 1.2 }}
                          whileTap={{ scale: 0.9 }}
                        />
                      ))}
                    </div>
                  )}
                  {project.images.length > 1 && (
                    <div className="flex space-x-2 mt-4 overflow-x-auto">
                      {project.images.map((image, index) => (
                        <motion.button
                          key={image.id}
                          onClick={() => setCurrentImageIndex(index)}
                          className={`flex-shrink-0 w-20 h-12 rounded-lg overflow-hidden border-2 transition-colors ${
                            index === currentImageIndex 
                              ? 'border-blue-500' 
                              : 'border-gray-600 hover:border-gray-500'
                          }`}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <img
                            src={image.url}
                            alt={image.alt}
                            className="w-full h-full object-cover"
                          />
                        </motion.button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <div className="lg:w-1/2 p-6 pt-16 overflow-y-auto">
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-3xl font-bold text-white">{project.name}</h2>
                    <div className="flex items-center space-x-4">
                      {project.stars > 0 && (
                        <div className="flex items-center text-yellow-400">
                          <Star className="w-5 h-5 mr-1" />
                          <span className="font-medium">{project.stars}</span>
                        </div>
                      )}
                      {project.forks > 0 && (
                        <div className="flex items-center text-gray-400">
                          <GitFork className="w-5 h-5 mr-1" />
                          <span>{project.forks}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className={`px-3 py-1 rounded-lg text-sm font-medium bg-gradient-to-r ${project.color} text-white`}>
                      {project.category}
                    </span>
                    <span className={`px-3 py-1 rounded-lg text-sm font-medium border ${
                      project.status === 'completed' ? 'bg-green-500/20 border-green-500/50 text-green-400' :
                      project.status === 'in-progress' ? 'bg-yellow-500/20 border-yellow-500/50 text-yellow-400' :
                      'bg-blue-500/20 border-blue-500/50 text-blue-400'
                    }`}>
                      {project.status === 'completed' ? 'Concluído' :
                       project.status === 'in-progress' ? 'Em Desenvolvimento' : 'Planejamento'}
                    </span>
                  </div>
                  <p className="text-gray-300 text-lg leading-relaxed mb-6">
                    {project.detailedDescription}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <motion.a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Github className="w-5 h-5" />
                      <span>Código</span>
                    </motion.a>
                    {project.documentationUrl && (
                      <motion.a
                        href={project.documentationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 bg-purple-600 hover:bg-purple-500 px-4 py-2 rounded-lg transition-colors"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <FileText className="w-5 h-5" />
                        <span>Docs</span>
                      </motion.a>
                    )}
                  </div>
                </div>
                <div className="mb-6">
                  <div className="flex space-x-1 bg-gray-800 rounded-lg p-1">
                    {[
                      { key: 'overview', label: 'Visão Geral', icon: Target },
                      { key: 'tech', label: 'Tecnologias', icon: Download },
                      { key: 'challenges', label: 'Desafios', icon: Lightbulb },
                      { key: 'features', label: 'Features', icon: CheckCircle }
                    ].map(({ key, label, icon: Icon }) => (
                      <motion.button
                        key={key}
                        onClick={() => setActiveTab(key as any)}
                        className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors text-sm font-medium ${
                          activeTab === key 
                            ? 'bg-blue-600 text-white' 
                            : 'text-gray-300 hover:text-white hover:bg-gray-700'
                        }`}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Icon className="w-4 h-4" />
                        <span>{label}</span>
                      </motion.button>
                    ))}
                  </div>
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    {activeTab === 'overview' && (
                      <div className="space-y-6">
                        <div>
                          <h4 className="text-lg font-semibold text-white mb-3 flex items-center">
                            <Clock className="w-5 h-5 mr-2 text-blue-400" />
                            Informações do Projeto
                          </h4>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="bg-gray-800/50 rounded-lg p-4">
                              <div className="text-gray-400 text-sm">Duração</div>
                              <div className="text-white font-medium">{project.timeline}</div>
                            </div>
                            <div className="bg-gray-800/50 rounded-lg p-4">
                              <div className="text-gray-400 text-sm">Linguagem</div>
                              <div className="text-white font-medium">{project.language}</div>
                            </div>
                            <div className="bg-gray-800/50 rounded-lg p-4">
                              <div className="text-gray-400 text-sm">Última Atualização</div>
                              <div className="text-white font-medium">{project.updated}</div>
                            </div>
                            <div className="bg-gray-800/50 rounded-lg p-4">
                              <div className="text-gray-400 text-sm">Status</div>
                              <div className="text-white font-medium">
                                {project.status === 'completed' ? 'Concluído' :
                                 project.status === 'in-progress' ? 'Em Desenvolvimento' : 'Planejamento'}
                              </div>
                            </div>
                          </div>
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold text-white mb-3">Topics</h4>
                          <div className="flex flex-wrap gap-2">
                            {project.topics.map((topic) => (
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
                    )}
                    {activeTab === 'tech' && (
                      <div>
                        <h4 className="text-lg font-semibold text-white mb-4">Stack Tecnológica</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {project.techStack.map((tech) => (
                            <motion.div
                              key={tech.name}
                              className="flex items-center space-x-3 bg-gray-800/50 rounded-lg p-3 border border-gray-700"
                              whileHover={{ scale: 1.02, borderColor: tech.color }}
                            >
                              <span className="text-2xl">{tech.icon}</span>
                              <div>
                                <div className="text-white font-medium">{tech.name}</div>
                                <div className="text-gray-400 text-sm capitalize">{tech.category}</div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    )}
                    {activeTab === 'challenges' && (
                      <div>
                        <h4 className="text-lg font-semibold text-white mb-4">Desafios & Aprendizados</h4>
                        <div className="space-y-6">
                          <div>
                            <h5 className="text-md font-medium text-red-400 mb-3 flex items-center">
                              <Target className="w-4 h-4 mr-2" />
                              Principais Desafios
                            </h5>
                            <ul className="space-y-2">
                              {project.challenges.map((challenge, index) => (
                                <motion.li
                                  key={index}
                                  className="flex items-start space-x-3 text-gray-300"
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: index * 0.1 }}
                                >
                                  <span className="w-2 h-2 bg-red-400 rounded-full mt-2 flex-shrink-0" />
                                  <span>{challenge}</span>
                                </motion.li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h5 className="text-md font-medium text-green-400 mb-3 flex items-center">
                              <Lightbulb className="w-4 h-4 mr-2" />
                              Principais Aprendizados
                            </h5>
                            <ul className="space-y-2">
                              {project.learnings.map((learning, index) => (
                                <motion.li
                                  key={index}
                                  className="flex items-start space-x-3 text-gray-300"
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: index * 0.1 }}
                                >
                                  <span className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0" />
                                  <span>{learning}</span>
                                </motion.li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    )}
                    {activeTab === 'features' && (
                      <div>
                        <h4 className="text-lg font-semibold text-white mb-4">Funcionalidades</h4>
                        <div className="grid gap-3">
                          {project.features.map((feature, index) => (
                            <motion.div
                              key={index}
                              className="flex items-start space-x-3 bg-gray-800/50 rounded-lg p-3"
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: index * 0.1 }}
                            >
                              <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                              <span className="text-gray-300">{feature}</span>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
          <AnimatePresence>
            {isImageFullscreen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-60 bg-black/95 flex items-center justify-center p-4"
                onClick={() => setIsImageFullscreen(false)}
              >
                <motion.img
                  src={project.images[currentImageIndex]?.url}
                  alt={project.images[currentImageIndex]?.alt}
                  className="max-w-full max-h-full object-contain"
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0.8 }}
                />
                <motion.button
                  onClick={() => setIsImageFullscreen(false)}
                  className="absolute top-4 right-4 p-2 bg-black/50 backdrop-blur-sm rounded-lg"
                  whileHover={{ scale: 1.1 }}
                >
                  <X className="w-6 h-6 text-white" />
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return createPortal(modalContent, document.body);
};

export default ProjectModal;