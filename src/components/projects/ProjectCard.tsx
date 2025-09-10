import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSpring, animated } from '@react-spring/web';
import { 
  Github, 
  ExternalLink, 
  Star, 
  GitFork, 
  Calendar, 
  Eye,
  Play,
  Code,
  Zap,
  Clock
} from 'lucide-react';
import { Project } from '../../types/project';

interface ProjectCardProps {
  project: Project;
  index: number;
  onOpenModal: (project: Project) => void;
  delay?: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ 
  project, 
  index, 
  onOpenModal, 
  delay = 0 
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const [springs, api] = useSpring(() => ({
    transform: 'perspective(600px) rotateX(0deg) rotateY(0deg) scale(1)',
    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
    config: { mass: 1, tension: 170, friction: 26 }
  }));

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isHovered) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;
    
    setMousePosition({ x, y });
    
    api.start({
      transform: `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`,
      boxShadow: '0 25px 50px rgba(0,0,0,0.25)'
    });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    api.start({
      transform: 'perspective(600px) rotateX(0deg) rotateY(0deg) scale(1)',
      boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
    });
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
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ 
        duration: 0.6, 
        delay: delay + index * 0.1,
        type: "spring",
        stiffness: 100
      }}
      whileHover={{ scale: 1.02 }}
      className="group relative cursor-pointer"
    >
      <animated.div
        style={springs}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={() => onOpenModal(project)}
        className="relative bg-gray-800/60 backdrop-blur-sm rounded-xl border border-gray-700/50 overflow-hidden"
      >
        <div className={`h-2 w-full bg-gradient-to-r ${project.color} relative overflow-hidden`}>
          <motion.div
            className="absolute inset-0 bg-white/20"
            animate={{
              x: isHovered ? ['-100%', '100%'] : '-100%'
            }}
            transition={{
              duration: 0.8,
              ease: "easeInOut"
            }}
          />
        </div>
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center space-x-3">
              <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                {project.name}
              </h3>
              <div className="flex items-center space-x-1">
                <div className={`w-2 h-2 rounded-full ${getStatusColor(project.status)}`} />
                <span className="text-xs text-gray-400">{getStatusText(project.status)}</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {project.stars > 0 && (
                <motion.div 
                  className="flex items-center text-yellow-400"
                  whileHover={{ scale: 1.1 }}
                >
                  <Star className="w-4 h-4 mr-1" />
                  <span className="text-sm font-medium">{project.stars}</span>
                </motion.div>
              )}
              {project.forks > 0 && (
                <motion.div 
                  className="flex items-center text-gray-400"
                  whileHover={{ scale: 1.1 }}
                >
                  <GitFork className="w-4 h-4 mr-1" />
                  <span className="text-sm">{project.forks}</span>
                </motion.div>
              )}
            </div>
          </div>
          <div className="mb-3">
            <span className="inline-flex items-center px-3 py-1 bg-gray-700/50 text-gray-300 rounded-full text-sm font-medium border border-gray-600/30">
              <Code className="w-3 h-3 mr-1" />
              {project.category}
            </span>
          </div>
          <p className="text-gray-300 mb-4 leading-relaxed line-clamp-3">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2 mb-4">
            {project.techStack.slice(0, 4).map((tech, idx) => (
              <motion.span
                key={tech.name}
                className="px-2 py-1 bg-gray-700/70 text-gray-300 rounded text-xs font-medium border border-gray-600/30"
                whileHover={{ scale: 1.05, backgroundColor: tech.color + '20' }}
                style={{ borderColor: tech.color + '40' }}
              >
                <span className="mr-1">{tech.icon}</span>
                {tech.name}
              </motion.span>
            ))}
            {project.techStack.length > 4 && (
              <span className="px-2 py-1 bg-gray-600/50 text-gray-400 rounded text-xs">
                +{project.techStack.length - 4} mais
              </span>
            )}
          </div>
          <div className="mb-4">
            <div className="flex items-center text-gray-400 text-sm mb-2">
              <Zap className="w-3 h-3 mr-1" />
              <span className="font-medium">Features principais:</span>
            </div>
            <ul className="text-gray-300 text-sm space-y-1">
              {project.features.slice(0, 2).map((feature, idx) => (
                <li key={idx} className="flex items-start">
                  <span className="w-1 h-1 bg-blue-400 rounded-full mt-2 mr-2 flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex justify-between items-center pt-4 border-t border-gray-700/50">
            <div className="flex items-center space-x-4">
              <div className="flex items-center text-gray-400 text-sm">
                <div className={`w-3 h-3 rounded-full mr-2 ${
                  project.language === 'TypeScript' ? 'bg-blue-500' :
                  project.language === 'JavaScript' ? 'bg-yellow-500' :
                  project.language === 'C#' ? 'bg-purple-500' :
                  'bg-gray-500'
                }`} />
                <span className="font-medium">{project.language}</span>
              </div>
              
              <div className="flex items-center text-gray-500 text-xs">
                <Clock className="w-3 h-3 mr-1" />
                <span>{project.timeline}</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <motion.button
                onClick={(e) => {
                  e.stopPropagation();
                  window.open(project.githubUrl, '_blank');
                }}
                className="p-2 bg-gray-700/70 rounded-lg hover:bg-gray-600 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Github className="w-4 h-4 text-white" />
              </motion.button>
              {project.liveUrl && (
                <motion.button
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open(project.liveUrl, '_blank');
                  }}
                  className="p-2 bg-blue-600 rounded-lg hover:bg-blue-500 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ExternalLink className="w-4 h-4 text-white" />
                </motion.button>
              )}
              {project.demoUrl && (
                <motion.button
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open(project.demoUrl, '_blank');
                  }}
                  className="p-2 bg-green-600 rounded-lg hover:bg-green-500 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Play className="w-4 h-4 text-white" />
                </motion.button>
              )}
            </div>
          </div>
          <div className="mt-3 text-xs text-gray-500 flex items-center justify-between">
            <div className="flex items-center">
              <Calendar className="w-3 h-3 mr-1" />
              Atualizado em {project.updated}
            </div>
            <motion.div 
              className="flex items-center text-blue-400 font-medium"
              whileHover={{ scale: 1.05 }}
            >
              <Eye className="w-3 h-3 mr-1" />
              Ver detalhes
            </motion.div>
          </div>
        </div>
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 pointer-events-none"
            />
          )}
        </AnimatePresence>
        <AnimatePresence>
          {isHovered && (
            <>
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ 
                    opacity: 0, 
                    scale: 0,
                    x: mousePosition.x,
                    y: mousePosition.y
                  }}
                  animate={{ 
                    opacity: [0, 1, 0], 
                    scale: [0, 1, 0],
                    x: mousePosition.x + (Math.random() - 0.5) * 100,
                    y: mousePosition.y + (Math.random() - 0.5) * 100
                  }}
                  transition={{
                    duration: 1,
                    delay: i * 0.1,
                    ease: "easeOut"
                  }}
                  className="absolute w-1 h-1 bg-blue-400 rounded-full pointer-events-none"
                />
              ))}
            </>
          )}
        </AnimatePresence>
      </animated.div>
    </motion.div>
    );
};

export default ProjectCard;