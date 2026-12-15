import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import CelebrityPhoto from '@/components/CelebrityPhoto';
import { getArticle, getCelebrity } from '@/lib/wikipedia';

export async function generateMetadata({
  params,
}: PageProps<'/celebrities/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const celebrity = await getCelebrity(slug);

  if (!celebrity) {
    return { title: 'Celebrity not found' };
  }

  return {
    title: celebrity.name,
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
    <>
      <h1 className="border-b border-line pb-1 font-serif text-3xl">
        {celebrity.name}
      </h1>

      <div className="mt-4 flex flex-col gap-6 sm:flex-row-reverse sm:justify-between">
        {/* Infobox, on the right like in a Wikipedia article */}
        <aside className="w-full shrink-0 self-start border border-line bg-surface p-1 text-center sm:w-72 lg:w-80">
          <div className="relative aspect-3/4 bg-heading">
            <CelebrityPhoto name={celebrity.name} imageUrl={celebrity.imageUrl} />
          </div>
          <p className="px-1 py-2 text-sm text-muted">{celebrity.description}</p>
          <p className="border-t border-line px-1 py-2">
            <strong className="text-xl">{celebrity.views.toLocaleString('en-US')}</strong>
            <span className="block text-xs text-muted">views in 30 days</span>
          </p>
        </aside>

        <div className="max-w-3xl flex-1 leading-7">
          {/* The bio is a separate request, so the rest of the page doesn't wait for it */}
          <Suspense fallback={<p className="text-muted motion-safe:animate-pulse">Loading bio…</p>}>
            <Bio name={celebrity.name} />
          </Suspense>
        </div>
      </div>
    </>
  );
}

async function Bio({ name }: { name: string }) {
  const article = await getArticle(name);

  return (
    <>
      <p>{article.bio}</p>
      <a
        href={article.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-block text-link hover:underline"
      >
        Read the full article on Wikipedia
      </a>
    </>
  );
}
