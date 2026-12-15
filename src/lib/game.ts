import type { Celebrity } from './wikipedia';

// A game is 10 guesses, and each guess compares two cards in a row,
// so it needs one card more than guesses
export const ROUNDS = 10;
export const DECK_SIZE = ROUNDS + 1;

export type Answer = 'higher' | 'lower';

// A card as the browser receives it: views is null while the card is hidden
export type Card = Omit<Celebrity, 'views'> & { views: number | null };

// Fisher-Yates shuffle: every order is equally likely
export function shuffle<T>(items: T[]): T[] {
  const result = [...items];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

// Only the first card shows its views: the rest are revealed one guess at a time
export function dealDeck(celebrities: Celebrity[], size = DECK_SIZE): Card[] {
  return shuffle(celebrities)
    .slice(0, size)
    .map((celebrity, index) => ({
      ...celebrity,
      views: index === 0 ? celebrity.views : null,
    }));
}

// A tie counts as correct, whatever the answer
export function isCorrectGuess(
  currentViews: number,
  nextViews: number,
  answer: Answer,
): boolean {
  if (nextViews === currentViews) {
    return true;
  }

  return answer === 'higher' ? nextViews > currentViews : nextViews < currentViews;
}
