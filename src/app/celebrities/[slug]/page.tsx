import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getCelebrity } from '@/lib/wikipedia';

export async function generateMetadata({
  params,
}: PageProps<'/celebrities/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const celebrity = await getCelebrity(slug);

  if (!celebrity) {
    return { title: 'Celebrity not found' };
  }

  return {
    title: `${celebrity.name} | WikiFame`,
    description: celebrity.description,
  };
}

export default async function CelebrityPage({
  params,
}: PageProps<'/celebrities/[slug]'>) {
  const { slug } = await params;
  const celebrity = await getCelebrity(slug);

  if (!celebrity) {
    notFound();
  }

  return (
    <main className="p-4">
      <div className="relative aspect-3/4 w-full max-w-sm bg-gray-200">
        {celebrity.imageUrl && (
          <Image
            src={celebrity.imageUrl}
            alt={celebrity.name}
            fill
            className="object-cover"
            // Same reason as in the grid: Wikipedia already resizes the photo
            unoptimized
          />
        )}
      </div>
      <h1>{celebrity.name}</h1>
      <p>{celebrity.description}</p>
      <p>{celebrity.views.toLocaleString('en-US')} views in the last 30 days</p>
      <p>{celebrity.bio}</p>
      <a href={celebrity.wikipediaUrl} target="_blank" rel="noopener noreferrer">
        View on Wikipedia
      </a>
    </main>
  );
}
