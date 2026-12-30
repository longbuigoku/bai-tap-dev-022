import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { ShowcaseCardItem } from '../data/cards';
import {
  getBackdropVariants,
  getButtonGestureProps,
  getModalVariants,
} from '../motion/variants';
import { CheckIcon, CloseIcon, HeartIcon } from './Icons';

interface AnimatedModalProps {
  item: ShowcaseCardItem | null;
  isFavorite: boolean;
  shouldReduceMotion: boolean;
  onClose: () => void;
  onToggleFavorite: (id: string) => void;
}

export function AnimatedModal({
  item,
  isFavorite,
  shouldReduceMotion,
  onClose,
  onToggleFavorite,
}: AnimatedModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!item) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  const backdropVariants = getBackdropVariants(shouldReduceMotion);
  const modalVariants = getModalVariants(shouldReduceMotion);
  const buttonGesture = getButtonGestureProps(shouldReduceMotion);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key="modal-backdrop"
          className="modal-backdrop"
          data-testid="modal-backdrop"
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
        >
          <motion.div
            key={item.id}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`modal-title-${item.id}`}
            aria-describedby={`modal-desc-${item.id}`}
            data-reduced-motion={String(shouldReduceMotion)}
            className="modal-dialog"
            style={{ '--card-accent': item.accent } as CSSProperties}
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <div className="modal-header">
              <div className="modal-heading-group">
                <span className="card-badge">
                  <span className="card-dot" aria-hidden="true" />
                  {item.badge}
                </span>
                <h2 id={`modal-title-${item.id}`} className="modal-title">
                  {item.title}
                </h2>
                <p className="card-subtitle">{item.subtitle}</p>
              </div>

              <motion.button
                ref={closeButtonRef}
                type="button"
                className="icon-button"
                aria-label="Đóng modal"
                whileHover={buttonGesture.whileHover}
                whileTap={buttonGesture.whileTap}
                onClick={onClose}
              >
                <CloseIcon />
              </motion.button>
            </div>

            <p id={`modal-desc-${item.id}`} className="modal-description">
              {item.description}
            </p>

            <div className="modal-metrics">
              {item.metrics.map((metric) => (
                <div key={metric.label} className="modal-metric-card">
                  <span className="metric-label">{metric.label}</span>
                  <span className="metric-value">{metric.value}</span>
                </div>
              ))}
            </div>

            <ul className="modal-specs">
              {item.specs.map((spec) => (
                <li key={spec} className="modal-spec-item">
                  <CheckIcon className="spec-check" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>

            <div className="modal-actions">
              <motion.button
                type="button"
                className="secondary-button"
                aria-pressed={isFavorite}
                whileHover={buttonGesture.whileHover}
                whileTap={buttonGesture.whileTap}
                onClick={() => onToggleFavorite(item.id)}
              >
                <HeartIcon filled={isFavorite} />
                <span>{isFavorite ? 'Đã yêu thích' : 'Yêu thích'}</span>
              </motion.button>

              <motion.button
                type="button"
                className="primary-button"
                whileHover={buttonGesture.whileHover}
                whileTap={buttonGesture.whileTap}
                onClick={onClose}
              >
                Đóng
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
