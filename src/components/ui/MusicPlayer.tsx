import React, { useEffect, useRef, useState } from 'react';
import { Music, Pause } from 'lucide-react';

/**
 * ---------------------------------------------------------------------
 * Coloque aqui o ID do vídeo do YouTube que você quer tocar como música
 * de fundo. É o trecho depois de "v=" na URL, ex:
 *   https://www.youtube.com/watch?v=XXXXXXXXXXX  ->  'XXXXXXXXXXX'
 *
 * Use um link que você tenha certeza que é uma fonte autorizada — a
 * reprodução acontece pelo player oficial do YouTube (via iframe API),
 * então nenhum áudio é baixado ou hospedado aqui: isso só embute o
 * player deles, respeitando as configurações de incorporação de quem
 * publicou o vídeo.
 * ---------------------------------------------------------------------
 */
// Cole aqui só o ID (não a URL inteira, e não apague as aspas).
const VIDEO_ID = 'mEpsyvKCV3k';
const TRACK_LABEL = 'BENEATH THE MASK — PERSONA 5 OST (INSTRUMENTAL)';
const HAS_VIDEO = VIDEO_ID.trim().length > 0;
// Volume padrão (0-100). Reduzido porque o volume original do vídeo estava alto.
const DEFAULT_VOLUME = 25;

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

const MusicPlayer: React.FC = () => {
  const [isReady, setIsReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const playerRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const unlockedRef = useRef(false);

  useEffect(() => {
    if (!HAS_VIDEO) return;

    const createPlayer = () => {
      if (!containerRef.current) return;
      playerRef.current = new window.YT.Player(containerRef.current, {
        videoId: VIDEO_ID,
        playerVars: {
          // Começa sozinho: navegadores só permitem autoplay com som se
          // o vídeo iniciar mudo. Por isso começa mudo e é liberado assim
          // que a pessoa interagir com a página (ver efeito abaixo).
          autoplay: 1,
          controls: 0,
          loop: 1,
          playlist: VIDEO_ID,
          mute: 1,
        },
        events: {
          onReady: (e: any) => {
            e.target.setVolume(DEFAULT_VOLUME);
            e.target.playVideo();
            setIsReady(true);
          },
          onStateChange: (e: any) => setIsPlaying(e.data === window.YT.PlayerState.PLAYING),
        },
      });
    };

    if (window.YT && window.YT.Player) {
      createPlayer();
    } else {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      document.body.appendChild(tag);
      window.onYouTubeIframeAPIReady = createPlayer;
    }
  }, []);

  // A música já começa tocando automaticamente, mas mudo (exigência dos
  // navegadores). Assim que a pessoa clicar, tocar na tela ou apertar
  // qualquer tecla pela primeira vez, o som é liberado com volume baixo.
  useEffect(() => {
    if (!HAS_VIDEO) return;

    const unlockAudio = () => {
      if (unlockedRef.current || !playerRef.current) return;
      unlockedRef.current = true;
      playerRef.current.unMute();
      playerRef.current.setVolume(DEFAULT_VOLUME);
      setIsMuted(false);
      window.removeEventListener('click', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
      window.removeEventListener('touchstart', unlockAudio);
    };

    window.addEventListener('click', unlockAudio);
    window.addEventListener('keydown', unlockAudio);
    window.addEventListener('touchstart', unlockAudio);

    return () => {
      window.removeEventListener('click', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
      window.removeEventListener('touchstart', unlockAudio);
    };
  }, []);

  const toggle = () => {
    if (!playerRef.current) return;
    if (isMuted) {
      // O botão também libera o som, caso ainda não tenha sido liberado.
      playerRef.current.unMute();
      playerRef.current.setVolume(DEFAULT_VOLUME);
      setIsMuted(false);
      unlockedRef.current = true;
    }
    if (isPlaying) {
      playerRef.current.pauseVideo();
    } else {
      playerRef.current.playVideo();
    }
  };

  if (!HAS_VIDEO) return null;

  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-center gap-0">
      <div ref={containerRef} className="w-0 h-0 overflow-hidden" />
      {isPlaying && (
        <div className="hidden sm:block bg-p5-black border border-p5-red/50 border-r-0 px-3 py-2 max-w-[180px] overflow-hidden">
          <div className="whitespace-nowrap font-accent uppercase text-[10px] tracking-widest text-p5-red-bright animate-marquee">
            {TRACK_LABEL} &nbsp;&nbsp;•&nbsp;&nbsp; {TRACK_LABEL}
          </div>
        </div>
      )}
      <button
        onClick={toggle}
        disabled={!isReady}
        aria-label={isPlaying ? 'Pausar música' : 'Tocar música'}
        className="p-3 bg-p5-red hover:bg-p5-red-bright disabled:opacity-50 text-white p5-clip-tag transition-colors shadow-lg"
      >
        {isPlaying ? <Pause className="w-5 h-5" /> : <Music className="w-5 h-5" />}
      </button>
    </div>
  );
};

export default MusicPlayer;
