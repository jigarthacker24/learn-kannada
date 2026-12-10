export interface SrsCardState {
  id: string;
  interval: number; // days
  ease: number;
  reps: number;
  nextReview: number; // epoch ms
}

export type SrsRating = 'again' | 'hard' | 'good' | 'easy';

const DAY_MS = 24 * 60 * 60 * 1000;

export function createInitialCard(id: string): SrsCardState {
  return {
    id,
    interval: 0,
    ease: 2.5,
    reps: 0,
    nextReview: Date.now(),
  };
}

export function reviewCard(card: SrsCardState, rating: SrsRating): SrsCardState {
  const qualityMap: Record<SrsRating, number> = {
    again: 1,
    hard: 3,
    good: 4,
    easy: 5,
  };
  const q = qualityMap[rating];
  let { interval, ease, reps } = card;

  if (q < 3) {
    reps = 0;
    interval = 1;
  } else {
    if (reps === 0) interval = 1;
    else if (reps === 1) interval = 3;
    else interval = Math.round(interval * ease);
    reps += 1;
  }

  ease = Math.max(1.3, ease + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));
  if (rating === 'easy') interval = Math.max(4, Math.round(interval * 1.3));
  if (rating === 'hard') interval = Math.max(1, Math.round(interval * 0.8));

  return {
    id: card.id,
    interval,
    ease: Number(ease.toFixed(2)),
    reps,
    nextReview: Date.now() + interval * DAY_MS,
  };
}
