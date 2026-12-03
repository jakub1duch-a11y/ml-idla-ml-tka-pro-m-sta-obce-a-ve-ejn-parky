import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

// Section text enters the viewport once; works with React.lazy and Suspense.
export default function MotionHeading({ children, className, id }) {
  const reduced = useReducedMotion();
  return (
    <motion.h2
      id={id}
      className={className}
      initial={reduced ? false : { opacity: 0.9, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.28 }}
      transition={{ duration: reduced ? 0 : 0.68, ease: [0.22, 1, 0.36, 1] }}
    >{children}</motion.h2>
  );
}
