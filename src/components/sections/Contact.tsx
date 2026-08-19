import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Github, Mail, Linkedin, MapPin, Coffee } from 'lucide-react';
import SlashTitle from '../ui/SlashTitle';
import BrushStroke from '../ui/BrushStroke';

const CONTACT_CARDS = [
  {
    icon: Github,
    title: 'GitHub',
    desc: 'Explore meus repositórios',
    href: 'https://github.com/zdog10127',
  },
  {
    icon: Mail,
    title: 'Email',
    desc: 'gabrieltelessantos48@gmail.com',
    href: 'mailto:gabrieltelessantos48@gmail.com',
  },
  {
    icon: Linkedin,
    title: 'LinkedIn',
    desc: 'Conecte-se profissionalmente',
    href: 'https://www.linkedin.com/in/gabriel-teles-76a486161',
  },
  {
    icon: MapPin,
    title: 'Localização',
    desc: 'Araxá/MG — disponível remoto',
    href: undefined,
  },
];

const Contact: React.FC = () => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="contact" className="py-24 px-4 relative p5-grid-bg" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-3">
            <BrushStroke className="w-14 h-3" />
            <span className="font-accent uppercase tracking-[0.3em] text-p5-red-bright text-sm">Negotiation</span>
            <BrushStroke className="w-14 h-3 -scale-x-100" />
          </div>
          <SlashTitle text="VAMOS CONVERSAR?" align="center" className="mb-6" />
          <p className="text-p5-cream/75 max-w-2xl mx-auto leading-relaxed font-body">
            Estou sempre aberto a novas oportunidades e projetos desafiadores. Se você tem uma ideia interessante
            ou quer colaborar, é só chamar.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {CONTACT_CARDS.map((card, index) => {
            const Wrapper: any = card.href ? motion.a : motion.div;
            return (
              <Wrapper
                key={card.title}
                href={card.href}
                target={card.href?.startsWith('http') ? '_blank' : undefined}
                rel={card.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="group bg-p5-panel border border-white/10 hover:border-p5-red p-6 text-center transition-colors block"
              >
                <div className="w-12 h-12 mx-auto mb-4 bg-p5-red group-hover:bg-p5-red-bright flex items-center justify-center transition-colors">
                  <card.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-display text-xl text-white mb-1 tracking-wide">{card.title}</h3>
                <p className="text-p5-cream/60 text-xs font-body break-words">{card.desc}</p>
              </Wrapper>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="relative bg-p5-panel border border-white/10 p-10 text-center overflow-hidden"
        >
          <div className="absolute inset-0 p5-halftone opacity-[0.05]" />
          <Coffee className="w-12 h-12 text-p5-red-bright mx-auto mb-5 relative" />
          <h3 className="font-display text-3xl text-white mb-3 tracking-wide relative">Que tal um café?</h3>
          <p className="text-p5-cream/75 mb-6 max-w-2xl mx-auto relative font-body">
            Adoro discutir arquitetura de software, sistemas real-time e novos projetos. Se você está procurando
            um desenvolvedor experiente e curioso, vamos conversar.
          </p>
          <div className="flex flex-wrap justify-center gap-3 relative">
            <span className="px-4 py-2 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-accent uppercase text-xs tracking-wider">
              Disponível para novos projetos
            </span>
            <span className="px-4 py-2 bg-p5-red/10 text-p5-red-bright border border-p5-red/30 font-accent uppercase text-xs tracking-wider">
              Trabalho remoto
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
