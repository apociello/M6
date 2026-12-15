'use client';

// Client Component: it needs state (the current round) and click handlers,
// and it calls our API from the browser

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import type { Answer, Card } from '@/lib/game';

type Status = 'guessing' | 'correct' | 'wrong' | 'won';

type GuessResult = {
  correct: boolean;
  views: number;
};

export default function Game({ initialCards }: { initialCards: Card[] }) {
  const [cards, setCards] = useState(initialCards);
  // Position of the card on the left; the one on the right is index + 1
  const [index, setIndex] = useState(0);
  const [status, setStatus] = useState<Status>('guessing');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const current = cards[index];
  const next = cards[index + 1];
  const totalRounds = cards.length - 1;
  const score = status === 'correct' || status === 'won' ? index + 1 : index;
  const isOver = status === 'wrong' || status === 'won';

  async function guess(answer: Answer) {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/guess', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ current: current.slug, next: next.slug, answer }),
      });

      if (!response.ok) {
        throw new Error(`The API responded with ${response.status}`);
      }

      const result: GuessResult = await response.json();

      // Reveal the views of the card on the right
      setCards(
        cards.map((card, position) =>
          position === index + 1 ? { ...card, views: result.views } : card,
        ),
      );

      if (!result.correct) {
        setStatus('wrong');
      } else if (index + 1 === totalRounds) {
        setStatus('won');
      } else {
        setStatus('correct');
      }
    } catch {
      setError('Something went wrong. Try again.');
    } finally {
      setIsLoading(false);
    }
  }

  function nextRound() {
    setIndex(index + 1);
    setStatus('guessing');
  }

  async function playAgain() {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/deck');

      if (!response.ok) {
        throw new Error(`The API responded with ${response.status}`);
      }

      const data: { cards: Card[] } = await response.json();
      setCards(data.cards);
      setIndex(0);
      setStatus('guessing');
    } catch {
      setError('Could not start a new game. Try again.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="mt-4">
      <p>
        Score: {score} / {totalRounds}
      </p>

      <div className="mt-4 grid max-w-2xl grid-cols-2 gap-4">
        <GameCard card={current} />
        <GameCard card={next} />
      </div>

      <div className="mt-4">
        {status === 'guessing' && (
          <>
            <p>
              Does {next.name} have more or fewer views than {current.name}?
            </p>
            <div className="mt-2 flex gap-2">
              <button onClick={() => guess('higher')} disabled={isLoading}>
                Higher
              </button>
              <button onClick={() => guess('lower')} disabled={isLoading}>
                Lower
              </button>
            </div>
          </>
        )}

        {status === 'correct' && (
          <>
            <p>Correct!</p>
            <button onClick={nextRound}>Next</button>
          </>
        )}

        {status === 'wrong' && <p>Wrong! You got {score} right.</p>}

        {status === 'won' && <p>You won! You got all {totalRounds} right.</p>}

        {isOver && (
          <>
            <button onClick={playAgain} disabled={isLoading}>
              Play again
            </button>
            <p className="mt-4">The celebrities in this game:</p>
            <ul>
              {cards.slice(0, index + 2).map((card) => (
                <li key={card.slug}>
                  <Link href={`/celebrities/${card.slug}`}>{card.name}</Link>
                </li>
              ))}
            </ul>
          </>
        )}

        {error && <p role="alert">{error}</p>}
      </div>
    </section>
  );
}

function GameCard({ card }: { card: Card }) {
  return (
    <article>
      <div className="relative aspect-3/4 bg-gray-200">
        {card.imageUrl && (
          <Image
            src={card.imageUrl}
            alt={card.name}
            fill
            className="object-cover"
            // Wikipedia already resizes the photo
            unoptimized
          />
        )}
      </div>
      <h2>{card.name}</h2>
      <p>{card.description}</p>
      <p>
        {card.views === null ? '? views' : `${card.views.toLocaleString('en-US')} views`}
      </p>
    </article>
  );
}
