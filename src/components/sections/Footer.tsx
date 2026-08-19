import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import Logo from '../ui/Logo';

const Footer: React.FC = () => {
  return (
    <footer className="py-10 px-4 border-t border-p5-red/30 bg-p5-black relative z-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <Logo className="w-9 h-9 shrink-0" />
            <div>
              <div className="font-display text-lg text-white tracking-wide">GABRIEL TELES</div>
              <p className="text-p5-gray text-xs font-accent uppercase tracking-wide">
                Full Stack Developer &amp; Software Architect
              </p>
            </div>
          </div>
          <div className="flex items-center gap-5">
            <a
              href="https://github.com/zdog10127"
              target="_blank"
              rel="noopener noreferrer"
              className="text-p5-gray hover:text-p5-red-bright transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/gabriel-teles-76a486161"
              target="_blank"
              rel="noopener noreferrer"
              className="text-p5-gray hover:text-p5-red-bright transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="mailto:gabrieltelessantos48@gmail.com"
              className="text-p5-gray hover:text-p5-red-bright transition-colors"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
        <div className="border-t border-white/10 mt-8 pt-6 text-center">
          <p className="text-p5-gray text-sm font-body">
            © {new Date().getFullYear()} Gabriel Teles. Desenvolvido com React + TypeScript.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
