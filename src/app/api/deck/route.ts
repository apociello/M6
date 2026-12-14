import { NextResponse } from 'next/server';
import { dealDeck } from '@/lib/game';
import { getCelebrities } from '@/lib/wikipedia';

// GET /api/deck → a new game: random cards, only the first one with its views
export async function GET() {
  try {
    const celebrities = await getCelebrities();
    return NextResponse.json({ cards: dealDeck(celebrities) });
  } catch {
    return NextResponse.json(
      { error: 'Wikipedia is not responding, try again later' },
      { status: 502 },
    );
  }
}
