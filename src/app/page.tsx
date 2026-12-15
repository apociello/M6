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
    <main>
      <h1 className="mb-4 text-center font-serif text-3xl sm:text-4xl">
        Who is more famous?
      </h1>
      <Game initialCards={cards} />
    </main>
  );
}
