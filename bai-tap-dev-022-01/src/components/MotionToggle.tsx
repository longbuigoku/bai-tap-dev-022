import { motion } from 'motion/react';
import type { MotionMode } from '../hooks/useMotionPreference';
import { SPRING_SNAPPY, getButtonGestureProps } from '../motion/variants';
import { SlidersIcon } from './Icons';

interface MotionToggleProps {
  mode: MotionMode;
  osPrefersReduced: boolean;
  shouldReduceMotion: boolean;
  onChange: (mode: MotionMode) => void;
}

const OPTIONS: { value: MotionMode; label: string }[] = [
  { value: 'system', label: 'System' },
  { value: 'full', label: 'Full' },
  { value: 'reduced', label: 'Reduced' },
];

export function MotionToggle({
  mode,
  osPrefersReduced,
  shouldReduceMotion,
  onChange,
}: MotionToggleProps) {
  const buttonGesture = getButtonGestureProps(shouldReduceMotion);

  return (
    <div className="motion-control">
      <div className="motion-status-row">
        <SlidersIcon />
        <span className="status-badge" data-testid="os-motion-status">
          OS: {osPrefersReduced ? 'Reduced' : 'Standard'}
        </span>
        <span
          className="status-badge"
          data-active={String(shouldReduceMotion)}
          data-testid="effective-motion-status"
        >
          Motion: {shouldReduceMotion ? 'Reduced' : 'Full'}
        </span>
      </div>

      <div
        className="segmented-control"
        role="radiogroup"
        aria-label="Motion preference mode"
      >
        {OPTIONS.map((option) => {
          const isSelected = mode === option.value;
          return (
            <motion.button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={isSelected}
              className="segmented-option"
              onClick={() => onChange(option.value)}
              whileHover={buttonGesture.whileHover}
              whileTap={buttonGesture.whileTap}
            >
              {isSelected && (
                <motion.span
                  className="segmented-pill"
                  layoutId={shouldReduceMotion ? undefined : 'motion-mode-pill'}
                  transition={shouldReduceMotion ? { duration: 0 } : SPRING_SNAPPY}
                  aria-hidden="true"
                />
              )}
              <span>{option.label}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
