import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import {
  Github,
  ExternalLink,
  Star,
  GitFork,
  Calendar,
  Eye,
  Lock,
  Clock,
} from 'lucide-react';
import { Project } from '../../types/project';

interface ProjectCardProps {
  project: Project;
  index: number;
  onOpenModal: (project: Project) => void;
  delay?: number;
}

const statusLabel: Record<Project['status'], string> = {
  completed: 'Concluído',
  'in-progress': 'Em Desenvolvimento',
  planning: 'Planejamento',
};

const statusDot: Record<Project['status'], string> = {
  completed: 'bg-emerald-500',
  'in-progress': 'bg-p5-red-bright',
  planning: 'bg-cyan-400',
};

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, onOpenModal, delay = 0 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 220, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 220, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    setIsHovered(false);
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: delay + index * 0.08 }}
      className="group relative cursor-pointer"
      style={{ perspective: 1000 }}
      onClick={() => onOpenModal(project)}
    >
      <motion.div
        ref={ref}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleLeave}
        className="relative bg-p5-panel border border-white/10 p-px"
      >
        {/* angled red corner accent */}
        <div className="absolute -top-2 -left-2 w-10 h-10 bg-p5-red p5-clip-tag pointer-events-none z-10" />

        <div className="relative bg-p5-ink p5-clip overflow-hidden">
          {/* top stripe */}
          <div className={`h-1.5 w-full bg-gradient-to-r ${project.color} relative overflow-hidden`}>
            <motion.div
              className="absolute inset-0 bg-white/30"
              animate={{ x: isHovered ? ['-120%', '120%'] : '-120%' }}
              transition={{ duration: 0.7, ease: 'easeInOut' }}
            />
          </div>

          <div className="p-6">
            <div className="flex justify-between items-start mb-3 gap-3">
              <div>
                <span
                  className="font-display text-2xl md:text-[1.7rem] leading-none tracking-wide text-p5-white glitch-hover"
                  data-text={project.name}
                >
                  {project.name}
                </span>
                <div className="flex items-center gap-2 mt-2">
                  <span className={`w-2 h-2 ${statusDot[project.status]}`} />
                  <span className="font-accent text-xs uppercase tracking-wider text-p5-gray">
                    {statusLabel[project.status]}
                  </span>
                  {project.isPrivate && (
                    <span className="flex items-center gap-1 text-p5-gray/80 text-xs font-accent uppercase tracking-wider">
                      <Lock className="w-3 h-3" /> Privado
                    </span>
                  )}
                </div>
              </div>
              <span className="shrink-0 font-accent uppercase text-xs tracking-wider bg-p5-red text-p5-white px-3 py-1 p5-clip-tag">
                {project.category}
              </span>
            </div>

            <p className="text-p5-cream/80 text-sm leading-relaxed mb-4 line-clamp-3 font-body">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-4">
              {project.techStack.slice(0, 4).map((tech) => (
                <span
                  key={tech.name}
                  className="font-accent text-xs uppercase tracking-wide px-2 py-1 border border-white/15 text-p5-cream/90"
                >
                  {tech.icon} {tech.name}
                </span>
              ))}
              {project.techStack.length > 4 && (
                <span className="font-accent text-xs uppercase px-2 py-1 text-p5-gray">
                  +{project.techStack.length - 4}
                </span>
              )}
            </div>

            <div className="flex justify-between items-center pt-4 border-t border-white/10">
              <div className="flex items-center gap-4">
                <div className="flex items-center text-p5-gray text-xs font-accent uppercase tracking-wide">
                  <span
                    className={`w-2.5 h-2.5 mr-2 ${
                      project.language === 'TypeScript'
                        ? 'bg-blue-500'
                        : project.language === 'JavaScript'
                        ? 'bg-yellow-400'
                        : project.language === 'C#'
                        ? 'bg-purple-500'
                        : 'bg-p5-gray'
                    }`}
                  />
                  {project.language}
                </div>
                {(project.stars > 0 || project.forks > 0) && (
                  <div className="flex items-center gap-3 text-p5-gray text-xs">
                    {project.stars > 0 && (
                      <span className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 text-yellow-400" /> {project.stars}
                      </span>
                    )}
                    {project.forks > 0 && (
                      <span className="flex items-center gap-1">
                        <GitFork className="w-3.5 h-3.5" /> {project.forks}
                      </span>
                    )}
                  </div>
                )}
              </div>
              <div className="flex items-center gap-2">
                {!project.isPrivate && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      window.open(project.githubUrl, '_blank');
                    }}
                    className="p-2 bg-white/5 hover:bg-p5-red transition-colors"
                    aria-label="Ver código no GitHub"
                  >
                    <Github className="w-4 h-4 text-white" />
                  </button>
                )}
                {project.liveUrl && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      window.open(project.liveUrl, '_blank');
                    }}
                    className="p-2 bg-p5-red hover:bg-p5-red-bright transition-colors"
                    aria-label="Ver demo ao vivo"
                  >
                    <ExternalLink className="w-4 h-4 text-white" />
                  </button>
                )}
              </div>
            </div>

            <div className="mt-3 text-xs text-p5-gray flex items-center justify-between font-accent uppercase tracking-wide">
              <span className="flex items-center">
                <Calendar className="w-3 h-3 mr-1" /> {project.updated}
              </span>
              <span className="flex items-center gap-2">
                <Clock className="w-3 h-3" /> {project.timeline}
              </span>
            </div>

            <div className="mt-3 flex items-center gap-1 text-p5-red-bright font-display text-sm tracking-wide">
              <Eye className="w-3.5 h-3.5" /> VER DOSSIÊ COMPLETO
            </div>
          </div>

          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 p5-halftone opacity-[0.06] pointer-events-none"
              />
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProjectCard;
