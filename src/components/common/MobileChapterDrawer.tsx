import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

interface ChapterItem {
  id: string;
  label: string;
}

interface MobileChapterDrawerProps {
  title: string;
  chapters: ChapterItem[];
  accentTextClass?: string;
  accentBorderClass?: string;
}

export const MobileChapterDrawer: React.FC<MobileChapterDrawerProps> = ({
  title,
  chapters,
  accentTextClass = 'text-cyan-300',
  accentBorderClass = 'border-cyan-400/30',
}) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      {/* Sticky 3-line Menu Trigger on Mobile */}
      <div className="sticky top-[4.25rem] z-30 mb-5 flex items-center">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Open ${title}`}
          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl glass-panel border ${accentBorderClass} ${accentTextClass} text-xs font-bold shadow-lg`}
        >
          <Menu className="w-4 h-4" />
          <span>{title}</span>
        </button>
      </div>

      {/* Slide-over Side Navigation Drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed inset-y-0 left-0 w-72 max-w-[85vw] z-50 glass-panel border-r border-white/10 p-5 overflow-y-auto shadow-2xl"
            >
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
                <span className={`text-xs font-bold uppercase tracking-wider ${accentTextClass}`}>
                  {title}
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close chapters"
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <nav className="space-y-1">
                {chapters.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className={`block px-3 py-2 rounded-xl text-sm text-slate-300 hover:${accentTextClass} hover:bg-white/5 transition`}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
