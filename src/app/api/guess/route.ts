import { NextResponse } from 'next/server';
import { isCorrectGuess } from '@/lib/game';
import { getCelebrities } from '@/lib/wikipedia';

// POST /api/guess with { current, next, answer }
// → { correct, views }, where views are the next celebrity's views
export async function POST(request: Request) {
  // Anything can arrive in the body, so it stays unknown until it's checked
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'The body must be valid JSON' }, { status: 400 });
  }

  const { current, next, answer } = (body ?? {}) as Record<string, unknown>;

  if (
    typeof current !== 'string' ||
    typeof next !== 'string' ||
    (answer !== 'higher' && answer !== 'lower')
  ) {
    return NextResponse.json(
      { error: 'Send current and next slugs, and answer "higher" or "lower"' },
      { status: 400 },
    );
  }

  if (current === next) {
    return NextResponse.json(
      { error: 'Compare two different celebrities' },
      { status: 400 },
    );
  }

  let celebrities;

  try {
    celebrities = await getCelebrities();
  } catch {
    return NextResponse.json(
      { error: 'Wikipedia is not responding, try again later' },
      { status: 502 },
    );
  }

  const currentCelebrity = celebrities.find((item) => item.slug === current);
  const nextCelebrity = celebrities.find((item) => item.slug === next);

  if (!currentCelebrity || !nextCelebrity) {
    return NextResponse.json({ error: 'Celebrity not found' }, { status: 404 });
  }

  return NextResponse.json({
    correct: isCorrectGuess(currentCelebrity.views, nextCelebrity.views, answer),
    views: nextCelebrity.views,
  });
}
