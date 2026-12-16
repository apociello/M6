import { expect, test } from 'vitest';
import { dealDeck, isCorrectGuess } from './game';

// 20 invented celebrities, so the tests don't depend on Wikipedia
const celebrities = Array.from({ length: 20 }, (_, i) => ({
  slug: `celebrity-${i}`,
  name: `Celebrity ${i}`,
  description: '',
  imageUrl: null,
  views: 1000 + i,
}));

test('deals 11 different cards, enough for 10 guesses', () => {
  const deck = dealDeck(celebrities);
  const slugs = new Set(deck.map((card) => card.slug));

  expect(deck).toHaveLength(11);
  expect(slugs.size).toBe(11);
});

test('only the first card shows its views', () => {
  const [first, ...rest] = dealDeck(celebrities);

  expect(first.views).not.toBeNull();
  expect(rest.every((card) => card.views === null)).toBe(true);
});

test('checks the guess, and a tie is always correct', () => {
  expect(isCorrectGuess(100, 200, 'higher')).toBe(true);
  expect(isCorrectGuess(100, 200, 'lower')).toBe(false);
  expect(isCorrectGuess(100, 100, 'higher')).toBe(true);
  expect(isCorrectGuess(100, 100, 'lower')).toBe(true);
});
