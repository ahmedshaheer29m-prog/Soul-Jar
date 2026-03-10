import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Share2, BookOpen, ChevronDown, ChevronUp } from 'lucide-react';
import { InspirationalItem } from '../data/inspirational_items';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface VerseCardProps {
  item: InspirationalItem;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
  onShare?: () => void;
  showExample?: boolean;
  exampleIndex?: number;
}

export const VerseCard: React.FC<VerseCardProps> = ({
  item,
  isFavorite,
  onToggleFavorite,
  onShare,
  showExample = true,
  exampleIndex = 0
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const example = item.examples[exampleIndex % item.examples.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="w-full max-w-md mx-auto"
    >
      <div className={cn(
        "glass-card rounded-3xl p-6 md:p-8 flex flex-col gap-6 overflow-hidden relative",
        item.type === 'HADITH' && "bg-pastel-beige/20 border-pastel-beige/30"
      )}>
        {/* Type Badge */}
        <div className="absolute top-4 right-6 flex gap-2">
          <span className={cn(
            "text-[9px] font-bold px-2 py-0.5 rounded-full tracking-widest uppercase",
            item.type === 'QURAN' ? "bg-pastel-green/20 text-green-700" : "bg-pastel-blue/20 text-blue-700"
          )}>
            {item.type}
          </span>
        </div>

        {/* Arabic Text */}
        <div className="text-center">
          {item.arabic && (
            <p className="arabic-text text-3xl md:text-4xl leading-relaxed text-soul-ink/90 mb-4">
              {item.arabic}
            </p>
          )}
          <p className="text-sm font-medium text-soul-ink/50 tracking-wider uppercase">
            {item.reference}
          </p>
        </div>

        {/* English Translation */}
        <div className="relative">
          <div className={cn(
            "absolute -left-2 top-0 w-1 h-full rounded-full opacity-50",
            item.type === 'QURAN' ? "bg-pastel-blue" : "bg-pastel-beige"
          )} />
          <p className="pl-4 text-lg md:text-xl font-light italic leading-relaxed text-soul-ink/80" style={{ color: 'var(--text-primary)' }}>
            "{item.english}"
          </p>
        </div>

        {/* Modern Example */}
        {showExample && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={cn(
              "rounded-2xl p-5 border",
              item.type === 'QURAN' ? "bg-pastel-beige/10 border-pastel-beige/20" : "bg-white/5 border-white/10"
            )}
          >
            <div className="flex items-center gap-2 mb-2">
              <div className={cn(
                "w-2 h-2 rounded-full",
                item.type === 'QURAN' ? "bg-pastel-green" : "bg-pastel-blue"
              )} />
              <span className="text-xs font-semibold uppercase tracking-widest text-soul-ink/60">
                How it applies today
              </span>
            </div>
            <p className="text-sm leading-relaxed text-soul-ink/70">
              {example}
            </p>
          </motion.div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex gap-2">
            <button
              onClick={onToggleFavorite}
              className={cn(
                "p-3 rounded-full transition-colors",
                isFavorite ? "bg-red-50 text-red-500" : "bg-soul-ink/5 text-soul-ink/40 hover:bg-soul-ink/10"
              )}
            >
              <Heart className={cn("w-5 h-5", isFavorite && "fill-current")} />
            </button>
            <button
              onClick={onShare}
              className="p-3 rounded-full bg-soul-ink/5 text-soul-ink/40 hover:bg-soul-ink/10 transition-colors"
            >
              <Share2 className="w-5 h-5" />
            </button>
          </div>
          
          {item.type === 'QURAN' && item.context && (
            <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-full transition-all text-sm font-medium",
                isExpanded 
                  ? "bg-soul-ink text-white" 
                  : "bg-pastel-blue/40 text-soul-ink/60 hover:bg-pastel-blue/60"
              )}
            >
              <BookOpen className="w-4 h-4" />
              {isExpanded ? 'Hide Context' : 'Read Context'}
              {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            </button>
          )}
        </div>

        {/* Expanded Context */}
        <AnimatePresence>
          {isExpanded && item.type === 'QURAN' && item.context && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="pt-6 border-t border-soul-ink/5 space-y-8">
                {/* Before Verses */}
                {item.context.before.length > 0 && (
                  <div className="space-y-6 opacity-40">
                    {item.context.before.map((v, i) => (
                      <div key={i} className="text-center space-y-2">
                        <p className="arabic-text text-xl leading-relaxed">{v.arabic}</p>
                        <p className="text-xs italic font-light">"{v.english}"</p>
                        <p className="text-[9px] font-bold uppercase tracking-widest opacity-50">{v.ref}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Highlighted Target Verse */}
                <div className="text-center space-y-3 py-4 border-y border-pastel-blue/20">
                  <p className="arabic-text text-2xl leading-relaxed text-soul-ink font-bold">
                    {item.arabic}
                  </p>
                  <p className="text-xs font-bold text-soul-ink/40 tracking-widest uppercase">
                    {item.reference} (Target Verse)
                  </p>
                </div>

                {/* After Verses */}
                {item.context.after.length > 0 && (
                  <div className="space-y-6 opacity-40">
                    {item.context.after.map((v, i) => (
                      <div key={i} className="text-center space-y-2">
                        <p className="arabic-text text-xl leading-relaxed">{v.arabic}</p>
                        <p className="text-xs italic font-light">"{v.english}"</p>
                        <p className="text-[9px] font-bold uppercase tracking-widest opacity-50">{v.ref}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Explanation */}
                <div className="bg-pastel-beige/30 rounded-2xl p-6 border border-pastel-beige">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-2 h-2 rounded-full bg-pastel-green" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-soul-ink/60">
                      Healing Wisdom
                    </span>
                  </div>
                  <div className="text-xs text-soul-ink/70 leading-relaxed space-y-3">
                    {item.context.tafsir.split('\n\n').map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};
