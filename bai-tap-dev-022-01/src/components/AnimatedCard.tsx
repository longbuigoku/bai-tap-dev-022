import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, MouseEvent } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import type { ShowcaseCardItem } from '../data/cards';
import {
  getButtonGestureProps,
  getCardEntranceVariants,
  getCardGestureProps,
} from '../motion/variants';
import { ArrowUpRightIcon, HeartIcon } from './Icons';

interface AnimatedCardProps {
  item: ShowcaseCardItem;
  index: number;
  isFavorite: boolean;
  shouldReduceMotion: boolean;
  onSelect: (item: ShowcaseCardItem, triggerEl: HTMLElement | null) => void;
  onToggleFavorite: (id: string) => void;
}

const TILT_SPRING = { stiffness: 320, damping: 24, mass: 0.6 };
const MAX_TILT_DEG = 5;

export function AnimatedCard({
  item,
  index,
  isFavorite,
  shouldReduceMotion,
  onSelect,
  onToggleFavorite,
}: AnimatedCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const cardRef = useRef<HTMLElement>(null);

  const rotateXTarget = useMotionValue(0);
  const rotateYTarget = useMotionValue(0);
  const rotateX = useSpring(rotateXTarget, TILT_SPRING);
  const rotateY = useSpring(rotateYTarget, TILT_SPRING);

  useEffect(() => {
    if (shouldReduceMotion) {
      rotateXTarget.set(0);
      rotateYTarget.set(0);
    }
  }, [shouldReduceMotion, rotateXTarget, rotateYTarget]);

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (shouldReduceMotion || !cardRef.current) {
      return;
    }

    const rect = cardRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) {
      return;
    }

    const offsetX = event.clientX - rect.left;
    const offsetY = event.clientY - rect.top;
    const normalizedX = offsetX / rect.width;
    const normalizedY = offsetY / rect.height;

    rotateYTarget.set((normalizedX - 0.5) * MAX_TILT_DEG * 2);
    rotateXTarget.set((0.5 - normalizedY) * MAX_TILT_DEG * 2);

    cardRef.current.style.setProperty('--spot-x', `${Math.round(normalizedX * 100)}%`);
    cardRef.current.style.setProperty('--spot-y', `${Math.round(normalizedY * 100)}%`);
  };

  const resetTilt = () => {
    rotateXTarget.set(0);
    rotateYTarget.set(0);
    if (cardRef.current) {
      cardRef.current.style.setProperty('--spot-x', '50%');
      cardRef.current.style.setProperty('--spot-y', '50%');
    }
  };

  const handleCardClick = (event: MouseEvent<HTMLElement>) => {
    const target = event.target as HTMLElement;
    if (target.closest('[data-favorite-control="true"]')) {
      return;
    }
    onSelect(item, openButtonRef.current ?? cardRef.current);
  };

  const cardStyle = {
    '--card-accent': item.accent,
    rotateX: shouldReduceMotion ? 0 : rotateX,
    rotateY: shouldReduceMotion ? 0 : rotateY,
  } as CSSProperties;

  const entranceVariants = getCardEntranceVariants(shouldReduceMotion);
  const gestureProps = getCardGestureProps(shouldReduceMotion);
  const buttonGesture = getButtonGestureProps(shouldReduceMotion);

  return (
    <motion.article
      ref={cardRef}
      className="showcase-card"
      style={cardStyle}
      variants={entranceVariants}
      initial="hidden"
      animate="visible"
      custom={index}
      whileHover={gestureProps.whileHover}
      whileTap={gestureProps.whileTap}
      data-card-id={item.id}
      data-hovered={String(isHovered)}
      data-pressed={String(isPressed)}
      data-reduced-motion={String(shouldReduceMotion)}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => {
        setIsHovered(false);
        setIsPressed(false);
        resetTilt();
      }}
      onTapStart={() => setIsPressed(true)}
      onTap={() => setIsPressed(false)}
      onTapCancel={() => setIsPressed(false)}
      onPointerDown={() => setIsPressed(true)}
      onPointerUp={() => setIsPressed(false)}
      onPointerLeave={() => {
        setIsHovered(false);
        setIsPressed(false);
        resetTilt();
      }}
      onMouseMove={handleMouseMove}
      onClick={handleCardClick}
    >
      <div className="card-header">
        <span className="card-badge">
          <span className="card-dot" aria-hidden="true" />
          {item.badge}
        </span>

        <motion.button
          type="button"
          className="icon-button"
          data-favorite-control="true"
          aria-pressed={isFavorite}
          aria-label={`${isFavorite ? 'Bỏ yêu thích' : 'Yêu thích'} ${item.title}`}
          whileHover={buttonGesture.whileHover}
          whileTap={buttonGesture.whileTap}
          onClick={(event) => {
            event.stopPropagation();
            onToggleFavorite(item.id);
          }}
        >
          <HeartIcon filled={isFavorite} />
        </motion.button>
      </div>

      <div className="card-body">
        <h2 className="card-title">{item.title}</h2>
        <p className="card-subtitle">{item.subtitle}</p>
        <p className="card-summary">{item.summary}</p>
      </div>

      <div className="card-metrics" aria-label={`Thông số ${item.title}`}>
        {item.metrics.map((metric) => (
          <div key={metric.label} className="metric-item">
            <span className="metric-label">{metric.label}</span>
            <span className="metric-value">{metric.value}</span>
          </div>
        ))}
      </div>

      <div className="card-footer">
        <motion.button
          ref={openButtonRef}
          type="button"
          className="primary-button"
          whileHover={buttonGesture.whileHover}
          whileTap={buttonGesture.whileTap}
          onClick={(event) => {
            event.stopPropagation();
            onSelect(item, openButtonRef.current);
          }}
        >
          <span>Xem chi tiết</span>
          <ArrowUpRightIcon />
        </motion.button>

        <span className="card-hint">Hover &amp; tap</span>
      </div>
    </motion.article>
  );
}
