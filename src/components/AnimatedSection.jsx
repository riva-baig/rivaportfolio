import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import './AnimatedSection.css';

const ANIMATION_VARIANTS = {
  fadeUp: {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  },
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  slideLeft: {
    hidden: { opacity: 0, x: -60 },
    visible: { opacity: 1, x: 0 },
  },
  slideRight: {
    hidden: { opacity: 0, x: 60 },
    visible: { opacity: 1, x: 0 },
  },
  scaleIn: {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1 },
  },
};

const IMMEDIATE = {
  hidden: { opacity: 1 },
  visible: { opacity: 1 },
};

export default function AnimatedSection({
  type = 'fadeUp',
  delay = 0,
  duration = 0.6,
  threshold = 0.2,
  className = '',
  children,
  ...rest
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: threshold });
  const prefersReducedMotion = useReducedMotion();

  const variants = prefersReducedMotion
    ? IMMEDIATE
    : ANIMATION_VARIANTS[type] || ANIMATION_VARIANTS.fadeUp;

  return (
    <motion.div
      ref={ref}
      className={`animated-section ${className}`.trim()}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={variants}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : {
              duration,
              delay,
              ease: [0.16, 1, 0.3, 1],
            }
      }
      {...rest}
    >
      {children}
    </motion.div>
  );
}
