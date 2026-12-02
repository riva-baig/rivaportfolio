/* ============================================
   PAGE TRANSITION
   Wraps page content with a smooth fade + slide
   transition using framer-motion.
   ============================================ */
import { motion } from 'framer-motion';

/* Ease-out-expo curve for a luxurious feel */
const easeOutExpo = [0.16, 1, 0.3, 1];

const pageVariants = {
  initial: {
    opacity: 0,
    y: 20,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: easeOutExpo,
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: {
      duration: 0.3,
      ease: 'easeInOut',
    },
  },
};

function PageTransition({ children, className = '' }) {
  return (
    <motion.div
      className={`page-transition ${className}`}
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {children}
    </motion.div>
  );
}

export default PageTransition;
