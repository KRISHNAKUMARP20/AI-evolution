import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Film, Copy, Check } from 'lucide-react';

export interface DocumentaryProps {
  title: string;
  subtitle: string;
  themeColor: string;
  captions: string[];
  prompt: string;
}

export const GptDocumentaryPlayer: React.FC<DocumentaryProps> = ({
  title,
  subtitle,
  themeColor,
  captions,
  prompt,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = (canvas.width = 640);
    const h = (canvas.height = 240);

    const particles = Array.from({ length: 48 }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.9,
      vy: (Math.random() - 0.5) * 0.9,
      r: 1.5 + (i % 3),
    }));

    let animId = 0;
    const render = () => {
      ctx.fillStyle = 'rgba(5, 8, 22, 0.35)';
      ctx.fillRect(0, 0, w, h);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (playing) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = themeColor;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 85) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `${themeColor}33`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [playing, themeColor]);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setPlaying(false);
          return 100;
        }
        return prev + 1;
      });
    }, 180);
    return () => clearInterval(timer);
  }, [playing]);

  const captionIndex = Math.min(
    captions.length - 1,
    Math.floor((progress / 100) * captions.length)
  );

  const handleCopy = () => {
    navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="mt-5 rounded-2xl overflow-hidden border border-white/10 bg-cosmos-950/90">
      <div className="relative">
        <canvas ref={canvasRef} className="w-full h-48 sm:h-56 object-cover block" />
        <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-cosmos-950/80 border border-white/10 text-[11px] font-mono text-cyan-300 flex items-center gap-1.5">
          <Film className="w-3.5 h-3.5" />
          {title}
        </div>
        <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-cosmos-950 via-cosmos-950/80 to-transparent">
          <p className="text-xs sm:text-sm text-white font-medium text-center">
            {captions[captionIndex]}
          </p>
        </div>
      </div>

      <div className="p-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-cosmos-900/60">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (progress >= 100) setProgress(0);
              setPlaying((p) => !p);
            }}
            className="px-3 py-1.5 rounded-lg bg-cyan-500 text-slate-950 font-bold text-xs flex items-center gap-1.5 hover:bg-cyan-400 transition"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {playing ? 'Pause' : progress >= 100 ? 'Replay' : 'Play AI Film'}
          </button>
          <button
            type="button"
            onClick={() => {
              setProgress(0);
              setPlaying(true);
            }}
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 transition"
            title="Restart"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          <span className="text-[11px] text-slate-400 hidden sm:inline">{subtitle}</span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 flex items-center gap-1.5 transition"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? 'Prompt Copied' : 'Copy AI Video Prompt'}
        </button>
      </div>

      <div className="h-1 bg-cosmos-800 w-full">
        <div
          className="h-full transition-all duration-150"
          style={{ width: `${progress}%`, backgroundColor: themeColor }}
        />
      </div>
    </div>
  );
};
