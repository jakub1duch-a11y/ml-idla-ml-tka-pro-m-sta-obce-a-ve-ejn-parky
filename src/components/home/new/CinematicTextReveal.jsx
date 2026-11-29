import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { HERO_MOTION, splitMotionWords } from '@/lib/hero-motion-tokens';

const easeOut = [0.22, 1, 0.36, 1];

/**
 * Semantic H1 with individually revealed words. Text remains in the DOM for
 * indexing and assistive technology; reduced-motion users see it immediately.
 */
export default function CinematicTextReveal({ text, className = '' }) {
  const reduced = useReducedMotion();
  const words = splitMotionWords(text);
  return (
    <h1 className={className} aria-label={text}>
      <span aria-hidden="true">
        {words.map((word, index) => (
          <React.Fragment key={`word-${index}`}>
            <motion.span
              className="inline-block"
              initial={reduced ? false : {
                opacity: 0,
                y: HERO_MOTION.wordRisePx,
                filter: `blur(${HERO_MOTION.wordBlurPx}px)`,
              }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{
                duration: reduced ? 0 : HERO_MOTION.wordDurationSeconds,
                delay: reduced ? 0 : 0.12 + index * HERO_MOTION.wordStaggerSeconds,
                ease: easeOut,
              }}
            >
              {word}
            </motion.span>
            {index < words.length - 1 ? ' ' : null}
          </React.Fragment>
        ))}
      </span>
    </h1>
  );
}
