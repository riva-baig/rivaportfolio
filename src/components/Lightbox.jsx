import { useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Lightbox.css';

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, transition: { duration: 0.25, ease: [0.65, 0, 0.35, 1] } },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    transition: { duration: 0.25, ease: [0.65, 0, 0.35, 1] },
  },
};

export default function Lightbox({
  images = [],
  currentIndex = 0,
  isOpen = false,
  onClose,
  onNext,
  onPrev,
}) {
  const current = images[currentIndex];
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === images.length - 1;

  /* Keyboard navigation */
  const handleKeyDown = useCallback(
    (e) => {
      if (!isOpen) return;
      switch (e.key) {
        case 'Escape':
          onClose?.();
          break;
        case 'ArrowLeft':
          if (!isFirst) onPrev?.();
          break;
        case 'ArrowRight':
          if (!isLast) onNext?.();
          break;
        default:
          break;
      }
    },
    [isOpen, isFirst, isLast, onClose, onPrev, onNext],
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  /* Body scroll lock */
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('scroll-locked');
    } else {
      document.body.classList.remove('scroll-locked');
    }
    return () => document.body.classList.remove('scroll-locked');
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          className="lightbox"
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          role="dialog"
          aria-label="Image lightbox"
          aria-modal="true"
          onClick={onClose}
        >
          {/* Close */}
          <button
            className="lightbox__close"
            onClick={(e) => {
              e.stopPropagation();
              onClose?.();
            }}
            aria-label="Close lightbox"
          >
            ✕
          </button>

          {/* Prev arrow */}
          {!isFirst && (
            <button
              className="lightbox__arrow lightbox__arrow--prev"
              onClick={(e) => {
                e.stopPropagation();
                onPrev?.();
              }}
              aria-label="Previous image"
            >
              ‹
            </button>
          )}

          {/* Image + info */}
          <motion.div
            className="lightbox__image-container"
            variants={imageVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            key={currentIndex}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              className="lightbox__image"
              src={current.src}
              alt={current.title || ''}
              draggable={false}
            />
          </motion.div>

          {(current.title || current.description || current.medium) && (
            <div className="lightbox__info" onClick={(e) => e.stopPropagation()}>
              {current.title && <h2 className="lightbox__title">{current.title}</h2>}
              {current.description && (
                <p className="lightbox__description">{current.description}</p>
              )}
              {current.medium && <p className="lightbox__medium">{current.medium}</p>}
            </div>
          )}

          {/* Next arrow */}
          {!isLast && (
            <button
              className="lightbox__arrow lightbox__arrow--next"
              onClick={(e) => {
                e.stopPropagation();
                onNext?.();
              }}
              aria-label="Next image"
            >
              ›
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
