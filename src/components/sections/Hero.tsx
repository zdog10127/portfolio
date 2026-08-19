import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Mail, ChevronDown, Code, Users, Brain } from 'lucide-react';
import BrushStroke from '../ui/BrushStroke';

const ROLES = [
  'Full Stack Developer',
  'React Specialist',
  'TypeScript Expert',
  'Líder Técnico',
  'Software Architect',
  'C# / .NET Developer',
];

const EXPERIENCE = [
  {
    title: 'Software Developer',
    period: '5+ anos de experiência',
    description: 'Aplicações web, mobile e sistemas real-time — do protótipo à produção.',
    icon: Code,
  },
  {
    title: 'Líder Técnico',
    period: 'Coordenação de equipes',
    description: 'Coordenação de times e garantia de entregas de alta qualidade.',
    icon: Users,
  },
  {
    title: 'Software Architect',
    period: 'Clean Architecture',
    description: 'Especialista em Clean Architecture, microsserviços e cloud.',
    icon: Brain,
  },
];

interface HeroProps {
  onNavigate: (id: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const [typedText, setTypedText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    const currentRole = ROLES[roleIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (typedText.length < currentRole.length) {
            setTypedText(currentRole.slice(0, typedText.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), 1800);
          }
        } else if (typedText.length > 0) {
          setTypedText(typedText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % ROLES.length);
        }
      },
      isDeleting ? 45 : 90
    );
    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, roleIndex]);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden pt-24"
    >
      {/* background: diagonal red stripes + scanlines */}
      <div className="absolute inset-0 p5-stripes opacity-[0.05]" />
      <div className="absolute inset-0 p5-scanlines opacity-30 pointer-events-none" />
      <div className="absolute -right-32 top-1/4 w-[36rem] h-[36rem] bg-p5-red/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 mb-6">
            <BrushStroke className="w-10 h-2.5" />
            <span className="font-accent uppercase tracking-[0.4em] text-p5-red-bright text-xs md:text-sm">
              Take your heart
            </span>
            <BrushStroke className="w-10 h-2.5 -scale-x-100" />
          </div>

          <h1 className="font-display text-6xl sm:text-7xl md:text-9xl leading-[0.85] text-p5-white tracking-wide mb-2">
            GABRIEL
          </h1>
          <h1 className="font-display text-6xl sm:text-7xl md:text-9xl leading-[0.85] text-p5-red tracking-wide mb-8">
            TELES
          </h1>

          <div className="text-xl md:text-3xl text-p5-cream/90 mb-3 h-10 flex items-center justify-center font-accent uppercase tracking-wide">
            <span className="text-p5-red-bright font-bold">{typedText}</span>
            <span className="ml-1 w-[3px] h-7 bg-p5-red-bright animate-pulse" />
          </div>

          <p className="text-base md:text-lg text-p5-cream/70 mb-10 max-w-3xl mx-auto leading-relaxed font-body">
            <span className="font-semibold text-white">5+ anos de experiência</span> construindo sistemas web,
            mobile e real-time — de plataformas de chat com voz/vídeo a sistemas de gestão em produção.
            Especialista em <span className="text-p5-red-bright font-semibold">React</span>,{' '}
            <span className="text-p5-red-bright font-semibold">TypeScript</span>,{' '}
            <span className="text-p5-red-bright font-semibold">C#</span> e{' '}
            <span className="text-p5-red-bright font-semibold">.NET</span>.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-14">
            <a
              href="https://github.com/zdog10127"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/20 px-6 py-3 text-white font-accent uppercase tracking-widest text-sm transition-all p5-clip-btn"
            >
              <Github className="w-4 h-4 group-hover:rotate-12 transition-transform" />
              GitHub
            </a>
            <button
              onClick={() => onNavigate('contact')}
              className="group flex items-center gap-2 bg-p5-red hover:bg-p5-red-bright px-6 py-3 text-white font-accent uppercase tracking-widest text-sm transition-all p5-clip-btn"
            >
              <Mail className="w-4 h-4 group-hover:rotate-12 transition-transform" />
              Contato
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-4xl mx-auto">
            {EXPERIENCE.map((exp, index) => (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.12 }}
                className="group bg-p5-panel border border-white/10 hover:border-p5-red/60 p-5 text-left transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-p5-red group-hover:bg-p5-red-bright transition-colors shrink-0">
                    <exp.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-white tracking-wide">{exp.title}</h3>
                    <p className="text-p5-red-bright text-xs font-accent uppercase tracking-wide mb-2">{exp.period}</p>
                    <p className="text-p5-cream/70 text-sm leading-relaxed font-body">{exp.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.button
          onClick={() => onNavigate('about')}
          className="mt-14 text-p5-gray hover:text-white transition-colors"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          aria-label="Rolar para baixo"
        >
          <ChevronDown className="w-7 h-7 mx-auto" />
        </motion.button>
      </div>
    </section>
  );
};

export default Hero;
