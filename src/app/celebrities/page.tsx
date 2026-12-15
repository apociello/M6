import type { Metadata } from 'next';
import Link from 'next/link';
import CelebrityPhoto from '@/components/CelebrityPhoto';
import { getCelebrities } from '@/lib/wikipedia';

export const metadata: Metadata = { title: 'Celebrities' };

export default async function CelebritiesPage() {
  const celebrities = await getCelebrities();
  const byViews = celebrities.toSorted((a, b) => b.views - a.views);

  return (
    <>
      <h1 className="border-b border-line pb-1 font-serif text-3xl">
        List of celebrities by views
      </h1>
      <p className="mt-3">
        Every celebrity in the game, by Wikipedia views in the last 30 days.
      </p>

      <ol className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
        {byViews.map((celebrity, index) => (
          <li key={celebrity.slug}>
            <Link
              href={`/celebrities/${celebrity.slug}`}
              className="group flex h-full flex-col border border-line bg-surface p-1 hover:border-link"
            >
              <div className="relative aspect-3/4 bg-heading">
                <CelebrityPhoto name={celebrity.name} imageUrl={celebrity.imageUrl} />
              </div>
              <div className="flex flex-1 flex-col p-2">
                <h2 className="font-bold text-link group-hover:underline">
                  {index + 1}. {celebrity.name}
                </h2>
                <p className="mt-1 text-xs text-muted">{celebrity.description}</p>
                <p className="mt-auto pt-2 text-sm">
                  <strong>{celebrity.views.toLocaleString('en-US')}</strong> views
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </>
  );
}
