import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';
import { SHOWCASE_CARDS } from '../data/cards';
import { REDUCED_MOTION_QUERY } from '../hooks/useMotionPreference';

type MediaListener = (event: MediaQueryListEvent) => void;

function createMatchMediaController(initialMatches = false) {
  let matches = initialMatches;
  const listeners = new Set<MediaListener>();

  const mockMatchMedia = vi.fn().mockImplementation((query: string) => {
    const isReducedQuery = query === REDUCED_MOTION_QUERY;
    return {
      get matches() {
        return isReducedQuery ? matches : false;
      },
      media: query,
      onchange: null,
      addListener: (listener: MediaListener) => {
        if (isReducedQuery) listeners.add(listener);
      },
      removeListener: (listener: MediaListener) => {
        if (isReducedQuery) listeners.delete(listener);
      },
      addEventListener: (_type: string, listener: MediaListener) => {
        if (isReducedQuery) listeners.add(listener);
      },
      removeEventListener: (_type: string, listener: MediaListener) => {
        if (isReducedQuery) listeners.delete(listener);
      },
      dispatchEvent: () => false,
    };
  });

  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: mockMatchMedia,
  });

  return {
    triggerChange(nextMatches: boolean) {
      matches = nextMatches;
      const event = {
        matches: nextMatches,
        media: REDUCED_MOTION_QUERY,
      } as MediaQueryListEvent;
      act(() => {
        listeners.forEach((listener) => listener(event));
      });
    },
  };
}

describe('Animated Card & Modal Showcase', () => {
  beforeEach(() => {
    createMatchMediaController(false);
    document.body.style.overflow = '';
    delete document.documentElement.dataset.reducedMotion;
  });

  it('renders all showcase cards and motion preference controls', () => {
    render(<App />);

    for (const card of SHOWCASE_CARDS) {
      expect(screen.getByRole('heading', { name: card.title })).toBeInTheDocument();
    }

    expect(screen.getByRole('radiogroup', { name: /motion preference mode/i })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'System' })).toBeChecked();
    expect(screen.getByTestId('os-motion-status')).toHaveTextContent('OS: Standard');
    expect(screen.getByTestId('effective-motion-status')).toHaveTextContent('Motion: Full');
  });

  it('opens modal from card action and card surface, and closes via button, backdrop, and Escape with focus restore', async () => {
    const user = userEvent.setup();
    render(<App />);

    const detailButtons = screen.getAllByRole('button', { name: /xem chi tiết/i });
    const firstButton = detailButtons[0]!;
    const firstCard = SHOWCASE_CARDS[0]!;

    await user.click(firstButton);
    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveTextContent(firstCard.description);
    expect(document.body.style.overflow).toBe('hidden');

    // Close via close button
    await user.click(screen.getByRole('button', { name: 'Đóng modal' }));
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
    await waitFor(() => {
      expect(firstButton).toHaveFocus();
    });
    expect(document.body.style.overflow).toBe('');

    // Open by clicking card surface, close via backdrop click
    const secondCardElement = document.querySelector(`[data-card-id="${SHOWCASE_CARDS[1]!.id}"]`)!;
    await user.click(secondCardElement);
    expect(screen.getByRole('dialog')).toHaveTextContent(SHOWCASE_CARDS[1]!.description);

    await user.click(screen.getByTestId('modal-backdrop'));
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    // Open again, close via Escape
    await user.click(detailButtons[2]!);
    expect(screen.getByRole('dialog')).toHaveTextContent(SHOWCASE_CARDS[2]!.description);

    await user.keyboard('{Escape}');
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
    await waitFor(() => {
      expect(detailButtons[2]!).toHaveFocus();
    });
  });

  it('toggles favorite state on card and inside modal without accidentally opening modal from favorite button', async () => {
    const user = userEvent.setup();
    render(<App />);

    const cardFavButton = screen.getByRole('button', {
      name: `Yêu thích ${SHOWCASE_CARDS[0]!.title}`,
    });
    expect(cardFavButton).toHaveAttribute('aria-pressed', 'false');

    await user.click(cardFavButton);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: `Bỏ yêu thích ${SHOWCASE_CARDS[0]!.title}` }),
    ).toHaveAttribute('aria-pressed', 'true');

    // Open modal and verify synced favorite state, then toggle off
    const firstDetailButton = screen.getAllByRole('button', { name: /xem chi tiết/i })[0]!;
    await user.click(firstDetailButton);

    const modalFavButton = screen.getByRole('button', { name: 'Đã yêu thích' });
    expect(modalFavButton).toHaveAttribute('aria-pressed', 'true');

    await user.click(modalFavButton);
    expect(screen.getByRole('button', { name: 'Yêu thích' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
    expect(
      screen.getByRole('button', { name: `Yêu thích ${SHOWCASE_CARDS[0]!.title}` }),
    ).toHaveAttribute('aria-pressed', 'false');
  });

  it('updates hover and tap gesture state attributes cleanly', () => {
    render(<App />);

    const cardElement = document.querySelector(`[data-card-id="${SHOWCASE_CARDS[0]!.id}"]`)!;
    expect(cardElement).toHaveAttribute('data-hovered', 'false');
    expect(cardElement).toHaveAttribute('data-pressed', 'false');

    fireEvent.pointerEnter(cardElement);
    expect(cardElement).toHaveAttribute('data-hovered', 'true');

    fireEvent.pointerDown(cardElement);
    expect(cardElement).toHaveAttribute('data-pressed', 'true');

    fireEvent.pointerUp(cardElement);
    expect(cardElement).toHaveAttribute('data-pressed', 'false');

    fireEvent.pointerLeave(cardElement);
    expect(cardElement).toHaveAttribute('data-hovered', 'false');
  });

  it('respects OS prefers-reduced-motion on initial load and updates reactively on change', async () => {
    const mediaController = createMatchMediaController(true);
    const user = userEvent.setup();
    render(<App />);

    expect(document.documentElement.dataset.reducedMotion).toBe('true');
    expect(screen.getByTestId('os-motion-status')).toHaveTextContent('OS: Reduced');
    expect(screen.getByTestId('effective-motion-status')).toHaveTextContent('Motion: Reduced');

    const firstDetailButton = screen.getAllByRole('button', { name: /xem chi tiết/i })[0]!;
    await user.click(firstDetailButton);
    expect(screen.getByRole('dialog')).toHaveAttribute('data-reduced-motion', 'true');

    // React to OS setting switching back to standard
    mediaController.triggerChange(false);
    expect(document.documentElement.dataset.reducedMotion).toBe('false');
    expect(screen.getByTestId('os-motion-status')).toHaveTextContent('OS: Standard');
    expect(screen.getByTestId('effective-motion-status')).toHaveTextContent('Motion: Full');
    expect(screen.getByRole('dialog')).toHaveAttribute('data-reduced-motion', 'false');
  });

  it('allows overriding reduced-motion manually via Reduced, Full, and System modes', async () => {
    const mediaController = createMatchMediaController(false);
    const user = userEvent.setup();
    render(<App />);

    expect(document.documentElement.dataset.reducedMotion).toBe('false');

    await user.click(screen.getByRole('radio', { name: 'Reduced' }));
    expect(document.documentElement.dataset.reducedMotion).toBe('true');
    expect(screen.getByTestId('effective-motion-status')).toHaveTextContent('Motion: Reduced');

    // OS changes while in Reduced mode — stays reduced
    mediaController.triggerChange(false);
    expect(document.documentElement.dataset.reducedMotion).toBe('true');

    await user.click(screen.getByRole('radio', { name: 'Full' }));
    expect(document.documentElement.dataset.reducedMotion).toBe('false');
    expect(screen.getByTestId('effective-motion-status')).toHaveTextContent('Motion: Full');

    // Even when OS prefers reduced, Full mode overrides it
    mediaController.triggerChange(true);
    expect(document.documentElement.dataset.reducedMotion).toBe('false');

    // Switching back to System restores OS preference
    await user.click(screen.getByRole('radio', { name: 'System' }));
    expect(document.documentElement.dataset.reducedMotion).toBe('true');
    expect(screen.getByTestId('effective-motion-status')).toHaveTextContent('Motion: Reduced');
  });
});
