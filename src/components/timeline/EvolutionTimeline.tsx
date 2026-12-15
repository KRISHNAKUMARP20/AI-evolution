import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { timelineEvents } from '../../data/timeline';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const EvolutionTimeline: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.timeline-card', {
        y: 50,
        opacity: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative max-w-5xl mx-auto py-8">
      <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-400 via-purple-500 to-amber-400 opacity-40" />

      <div className="space-y-10">
        {timelineEvents.map((event, idx) => {
          const isLeft = idx % 2 === 0;
          return (
            <div
              key={event.id}
              className={`timeline-card relative flex flex-col md:flex-row items-start ${
                isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
              } gap-8`}
            >
              <div className="hidden md:block md:w-1/2" />
              <div
                className="absolute left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-white shadow-lg"
                style={{ backgroundColor: event.color }}
              />
              <div className="ml-14 md:ml-0 md:w-1/2 glass-panel rounded-2xl p-6 hover:border-cyan-400/40 transition">
                <div className="flex items-center justify-between mb-2">
                  <span
                    className="text-xs font-bold px-2.5 py-1 rounded-full bg-white/5"
                    style={{ color: event.color }}
                  >
                    {event.date} • {event.category}
                  </span>
                  {event.modelId && (
                    <Link
                      to={`/models/${event.modelId}`}
                      className="text-xs text-cyan-300 hover:underline flex items-center gap-1"
                    >
                      Inspect <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{event.title}</h3>
                <p className="text-slate-300 text-sm mb-3">{event.summary}</p>
                <p className="text-xs text-emerald-300/90 mb-3">
                  <strong>Impact:</strong> {event.impact}
                </p>
                <div className="flex flex-wrap gap-2">
                  {event.highlights.map((h) => (
                    <span
                      key={h}
                      className="text-[11px] px-2.5 py-1 rounded-md bg-cosmos-800 text-slate-300 border border-white/5"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
