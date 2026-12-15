'use client';

// Client Component: it needs state (the current round) and click handlers,
// and it calls our API from the browser

import Link from 'next/link';
import { useState } from 'react';
import Button from '@/components/Button';
import CelebrityPhoto from '@/components/CelebrityPhoto';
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
  const playedCards = cards.slice(0, index + 2);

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
    <section className="mx-auto max-w-2xl">
      <div className="flex items-center justify-between gap-4 text-sm">
        <p>
          Score:{' '}
          <strong>
            {score} / {totalRounds}
          </strong>
        </p>
        <div className="flex gap-1" aria-hidden="true">
          {cards.slice(1).map((card, round) => (
            <span
              key={card.slug}
              className={`h-2 w-4 sm:w-6 ${round < score ? 'bg-right' : 'bg-heading'}`}
            />
          ))}
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3 sm:gap-6">
        <GameCard card={current} />
        <GameCard card={next} />
      </div>

      <div className="mt-4 text-center" aria-live="polite">
        {status === 'guessing' && (
          <>
            <p>
              Does <strong>{next.name}</strong> have more or fewer views than{' '}
              <strong>{current.name}</strong>?
            </p>
            <div className="mt-3 flex justify-center gap-3">
              <Button onClick={() => guess('higher')} disabled={isLoading}>
                ▲ More
              </Button>
              <Button onClick={() => guess('lower')} disabled={isLoading}>
                ▼ Fewer
              </Button>
            </div>
          </>
        )}

        {status === 'correct' && (
          <Notice tone="right" title="Correct!">
            <Button onClick={nextRound}>Next</Button>
          </Notice>
        )}

        {status === 'wrong' && (
          <Notice tone="wrong" title={`Wrong! You got ${score} right.`}>
            <Button onClick={playAgain} disabled={isLoading}>
              Play again
            </Button>
          </Notice>
        )}

        {status === 'won' && (
          <Notice tone="right" title={`You won! You got all ${totalRounds} right.`}>
            <Button onClick={playAgain} disabled={isLoading}>
              Play again
            </Button>
          </Notice>
        )}

        {error && (
          <p role="alert" className="mt-3 text-sm text-wrong">
            {error}
          </p>
        )}
      </div>

      {isOver && (
        <div className="mt-8">
          <h2 className="border-b border-line font-serif text-2xl">See also</h2>
          <ul className="mt-3 list-disc pl-6 text-sm leading-7">
            {playedCards.map((card) => (
              <li key={card.slug}>
                <Link
                  href={`/celebrities/${card.slug}`}
                  className="text-link hover:underline"
                >
                  {card.name}
                </Link>{' '}
                ({card.views?.toLocaleString('en-US')} views)
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

// Same box as the infobox at the top of a Wikipedia article
function GameCard({ card }: { card: Card }) {
  return (
    <article className="flex flex-col border border-line bg-surface p-1 text-center">
      <h2 className="bg-heading px-1 py-2 font-bold">{card.name}</h2>
      <div className="relative mt-1 aspect-square bg-heading">
        <CelebrityPhoto name={card.name} imageUrl={card.imageUrl} />
      </div>
      <p className="px-1 py-2 text-xs text-muted">{card.description}</p>
      <p className="mt-auto border-t border-line px-1 py-2">
        {card.views === null ? (
          <span className="block text-sm leading-7 text-link italic">[citation needed]</span>
        ) : (
          <strong className="block text-lg leading-7">{card.views.toLocaleString('en-US')}</strong>
        )}
        <span className="block text-xs text-muted">views in 30 days</span>
      </p>
    </article>
  );
}

// Same shape as the warning boxes of Wikipedia: a thick line on the left
function Notice({
  tone,
  title,
  children,
}: {
  tone: 'right' | 'wrong';
  title: string;
  children: React.ReactNode;
}) {
  const colors =
    tone === 'right'
      ? 'border-l-right bg-right-soft'
      : 'border-l-wrong bg-wrong-soft';

  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-3 border border-l-8 border-line p-3 text-left ${colors}`}
    >
      <p className="font-bold">{title}</p>
      {children}
    </div>
  );
}
