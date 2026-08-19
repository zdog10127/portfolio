import React from 'react';

interface LogoProps {
  className?: string;
}

/**
 * Emblema "GT" no estilo de arte do Persona 5: estilhaço vermelho
 * inclinado (mesmo corte diagonal usado em .p5-clip-tag), contorno preto
 * grosso, textura de linhas diagonais e uma aberração cromática estática
 * (contornos ciano/vermelho deslocados) imitando o efeito glitch usado no
 * resto do site.
 */
const Logo: React.FC<LogoProps> = ({ className }) => (
  <svg
    viewBox="0 0 100 100"
    className={className}
    role="img"
    aria-label="Logo Gabriel Teles"
  >
    <polygon
      points="8,14 88,14 76,86 8,86"
      fill="none"
      stroke="#1cfeff"
      strokeWidth="1.6"
      opacity="0.6"
      transform="translate(-1.8,-1.8)"
    />
    <polygon
      points="8,14 88,14 76,86 8,86"
      fill="none"
      stroke="#ff1f2e"
      strokeWidth="1.6"
      opacity="0.55"
      transform="translate(1.8,1.8)"
    />
    <polygon points="8,14 88,14 76,86 8,86" fill="#e0111a" stroke="#0a0908" strokeWidth="3" />
    <clipPath id="p5LogoClip">
      <polygon points="8,14 88,14 76,86 8,86" />
    </clipPath>
    <g clipPath="url(#p5LogoClip)" opacity="0.16" stroke="#f5f2ea" strokeWidth="1.3">
      <line x1="-6" y1="18" x2="26" y2="96" />
      <line x1="10" y1="10" x2="42" y2="96" />
      <line x1="26" y1="10" x2="58" y2="96" />
      <line x1="42" y1="10" x2="74" y2="96" />
      <line x1="58" y1="10" x2="90" y2="96" />
      <line x1="74" y1="10" x2="106" y2="96" />
    </g>
    <text
      x="46"
      y="59"
      textAnchor="middle"
      fontFamily="'Bebas Neue', sans-serif"
      fontSize="40"
      fill="#f5f2ea"
      stroke="#0a0908"
      strokeWidth="2.2"
      paintOrder="stroke"
      letterSpacing="0.5"
    >
      GT
    </text>
  </svg>
);

export default Logo;
