import { useCallback, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AnimatedCard } from './components/AnimatedCard';
import { AnimatedModal } from './components/AnimatedModal';
import { SparklesIcon } from './components/Icons';
import { MotionToggle } from './components/MotionToggle';
import { SHOWCASE_CARDS } from './data/cards';
import type { ShowcaseCardItem } from './data/cards';
import { useMotionPreference } from './hooks/useMotionPreference';

export function App() {
  const {
    mode,
    setMode,
    osPrefersReduced,
    shouldReduceMotion,
    motionConfigValue,
  } = useMotionPreference();

  const [selectedItem, setSelectedItem] = useState<ShowcaseCardItem | null>(null);
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(() => new Set());
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const handleSelectCard = useCallback(
    (item: ShowcaseCardItem, triggerEl: HTMLElement | null) => {
      lastTriggerRef.current = triggerEl;
      setSelectedItem(item);
    },
    [],
  );

  const handleCloseModal = useCallback(() => {
    setSelectedItem(null);
    const trigger = lastTriggerRef.current;
    if (trigger) {
      requestAnimationFrame(() => {
        trigger.focus();
      });
    }
  }, []);

  const handleToggleFavorite = useCallback((id: string) => {
    setFavoriteIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  return (
    <MotionConfig reducedMotion={motionConfigValue}>
      <div className="app-shell">
        <header className="hero">
          <div className="hero-copy">
            <span className="hero-eyebrow">
              <SparklesIcon />
              Bài tập Dev 022 · 01
            </span>
            <h1 className="hero-title">Animated Card &amp; Modal Showcase</h1>
            <p className="hero-subtitle">
              Chuyển động spring mượt mà, tương tác hover/tap trực quan và tôn trọng
              đầy đủ cài đặt <code>prefers-reduced-motion</code> của hệ thống.
            </p>
          </div>

          <MotionToggle
            mode={mode}
            osPrefersReduced={osPrefersReduced}
            shouldReduceMotion={shouldReduceMotion}
            onChange={setMode}
          />
        </header>

        <main className="card-grid-section">
          <div className="card-grid">
            {SHOWCASE_CARDS.map((item, index) => (
              <AnimatedCard
                key={item.id}
                item={item}
                index={index}
                isFavorite={favoriteIds.has(item.id)}
                shouldReduceMotion={shouldReduceMotion}
                onSelect={handleSelectCard}
                onToggleFavorite={handleToggleFavorite}
              />
            ))}
          </div>
        </main>

        <AnimatedModal
          item={selectedItem}
          isFavorite={selectedItem ? favoriteIds.has(selectedItem.id) : false}
          shouldReduceMotion={shouldReduceMotion}
          onClose={handleCloseModal}
          onToggleFavorite={handleToggleFavorite}
        />

        <footer className="app-footer">
          <span>
            Gestures: <code>whileHover</code> · <code>whileTap</code> · 3D tilt ±5°
          </span>
          <span>
            A11y: <code>MotionConfig</code> + <code>prefers-reduced-motion</code> + Esc / Focus restore
          </span>
        </footer>
      </div>
    </MotionConfig>
  );
}

export default App;
