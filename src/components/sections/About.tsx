import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Monitor, Code, Server, Smartphone, Gamepad2, Cpu, Rocket, Cloud, Zap } from 'lucide-react';
import { projectsData } from '../../data/projects';
import SlashTitle from '../ui/SlashTitle';
import BrushStroke from '../ui/BrushStroke';

const SKILLS = [
  { name: 'React', icon: Monitor, level: 95, description: 'SPAs e apps modernos com hooks e composição' },
  { name: 'TypeScript', icon: Code, level: 92, description: 'Tipagem estática de ponta a ponta' },
  { name: 'C# & .NET 8', icon: Server, level: 90, description: 'APIs, Clean Architecture e sistemas real-time' },
  { name: 'Node.js & Express', icon: Cpu, level: 85, description: 'APIs REST, filas e integrações' },
  { name: 'React Native / Expo', icon: Smartphone, level: 82, description: 'Apps mobile multiplataforma' },
  { name: 'Unity / Game Dev', icon: Gamepad2, level: 72, description: 'Prototipagem de jogos em C#' },
];

const totalProjects = projectsData.length;
const inProgress = projectsData.filter((p) => p.status === 'in-progress').length;
const stackCount = new Set(projectsData.flatMap((p) => p.techStack.map((t) => t.name))).size;

const STATS = [
  { value: '5+', label: 'Anos de Experiência' },
  { value: `${totalProjects}`, label: 'Projetos no Portfólio' },
  { value: `${inProgress}`, label: 'Em Produção Agora' },
  { value: `${stackCount}+`, label: 'Tecnologias Usadas' },
];

const About: React.FC = () => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="about" className="py-24 px-4 relative p5-grid-bg" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <div className="flex items-center gap-3 mb-3">
            <BrushStroke className="w-14 h-3" />
            <span className="font-accent uppercase tracking-[0.3em] text-p5-red-bright text-sm">Confidant</span>
          </div>
          <SlashTitle text="SOBRE MIM" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-14 items-start mb-16">
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="bg-p5-panel border border-white/10 p-8"
            >
              <h3 className="font-display text-2xl text-white mb-4 flex items-center gap-3 tracking-wide">
                <Rocket className="w-5 h-5 text-p5-red-bright" /> Experiência Profissional
              </h3>
              <p className="text-p5-cream/80 leading-relaxed mb-4 font-body">
                <span className="font-semibold text-white">Software Developer</span> com mais de 5 anos de
                experiência construindo aplicações web, mobile e sistemas em tempo real — de um clone de Discord
                com voz/vídeo próprio a um sistema de gestão clínica multidisciplinar em produção.
              </p>
              <p className="text-p5-cream/80 leading-relaxed font-body">
                Tenho experiência liderando times de desenvolvimento e garantindo entregas de qualidade. Gosto de
                arquitetar sistemas do zero — <span className="text-p5-red-bright font-semibold">Clean Architecture</span>,{' '}
                <span className="text-p5-red-bright font-semibold">microsserviços</span> e{' '}
                <span className="text-p5-red-bright font-semibold">infraestrutura como código</span>.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-p5-panel border border-white/10 p-8"
            >
              <h3 className="font-display text-2xl text-white mb-5 flex items-center gap-3 tracking-wide">
                <Zap className="w-5 h-5 text-p5-red-bright" /> Foco Atual
              </h3>
              <div className="space-y-3 font-body text-p5-cream/80">
                <div className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 bg-p5-red-bright shrink-0" />
                  Sistemas real-time (SignalR, WebRTC/LiveKit) em .NET 8
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 bg-p5-red-bright shrink-0" />
                  Apps mobile completos com Expo / React Native
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 bg-p5-red-bright shrink-0" />
                  Deploy e infraestrutura como código na AWS (Terraform)
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 bg-p5-red-bright shrink-0" />
                  Prototipagem de jogos (Unity) nas horas vagas
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-wrap gap-3"
            >
              {['Full Stack Developer', 'Líder Técnico', 'Software Architect'].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 bg-white/5 border border-p5-red/40 text-p5-red-bright font-accent uppercase text-xs tracking-widest"
                >
                  {tag}
                </span>
              ))}
            </motion.div>
          </div>

          <div>
            <motion.h3
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="font-display text-2xl text-white mb-8 flex items-center gap-3 tracking-wide"
            >
              <Cloud className="w-5 h-5 text-p5-red-bright" /> Stack Tecnológica
            </motion.h3>
            <div className="grid gap-4">
              {SKILLS.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="bg-p5-panel border border-white/10 p-5"
                >
                  <div className="flex items-center mb-3">
                    <div className="p-2.5 bg-p5-red mr-4">
                      <skill.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-display text-lg text-white tracking-wide">{skill.name}</h4>
                      <p className="text-p5-gray text-xs font-body">{skill.description}</p>
                    </div>
                  </div>
                  <div className="w-full bg-white/10 h-2 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                      transition={{ duration: 1, delay: 0.3 + index * 0.08, ease: 'easeOut' }}
                      className="h-2 bg-gradient-to-r from-p5-red to-p5-red-bright"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Stat strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10"
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="bg-p5-panel text-center py-8 px-4">
              <div className="font-display text-4xl md:text-5xl text-p5-red-bright">{stat.value}</div>
              <div className="text-p5-cream/70 font-accent uppercase text-xs tracking-wider mt-2">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
