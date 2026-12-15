import { connection } from 'next/server';
import Game from '@/components/Game';
import { dealDeck } from '@/lib/game';
import { getCelebrities } from '@/lib/wikipedia';

export default async function HomePage() {
  // Every visit needs a new random deck, so this page can't be prerendered once.
  // Unlike `dynamic = 'force-dynamic'`, this keeps the Wikipedia data cached.
  await connection();
  const cards = dealDeck(await getCelebrities());

  return (
    <main className="p-4">
      <h1>WikiFame</h1>
      <p>Who has more Wikipedia views in the last 30 days?</p>
      <Game initialCards={cards} />
    </main>
  );
}
