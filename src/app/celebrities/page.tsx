import Image from 'next/image';
import Link from 'next/link';
import { getCelebrities } from '@/lib/wikipedia';

export default async function CelebritiesPage() {
  const celebrities = await getCelebrities();
  const byViews = celebrities.toSorted((a, b) => b.views - a.views);

  return (
    <main className="p-4">
      <h1>Celebrities</h1>
      <p>Every celebrity in the game, from most to least viewed.</p>

      <ul className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {byViews.map((celebrity) => (
          <li key={celebrity.slug}>
            <Link href={`/celebrities/${celebrity.slug}`}>
              <div className="relative aspect-3/4 bg-gray-200">
                {celebrity.imageUrl && (
                  <Image
                    src={celebrity.imageUrl}
                    alt={celebrity.name}
                    fill
                    sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
                    className="object-cover"
                    // Wikipedia already resizes the photo. Optimizing it would make our
                    // server download every photo, and Wikipedia rate-limits that.
                    unoptimized
                  />
                )}
              </div>
              <h2>{celebrity.name}</h2>
              <p>{celebrity.description}</p>
              <p>{celebrity.views.toLocaleString('en-US')} views</p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
