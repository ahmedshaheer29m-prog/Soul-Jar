import React from 'react';
import { EMOTIONS, EmotionType } from '../data/verses';
import { motion } from 'framer-motion';

interface EmotionGridProps {
  onSelectEmotion: (emotion: EmotionType) => void;
}

export const EmotionGrid: React.FC<EmotionGridProps> = ({ onSelectEmotion }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 p-4">
      {EMOTIONS.map((emotion, index) => (
        <motion.button
          key={emotion.type}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.05 }}
          onClick={() => onSelectEmotion(emotion.type)}
          className={`emotion-btn ${emotion.color} border border-white/20`}
        >
          <span className="text-3xl mb-2">{emotion.emoji}</span>
          <span className="text-sm font-medium text-soul-ink/70">{emotion.type}</span>
        </motion.button>
      ))}
    </div>
  );
};
