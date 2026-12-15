'use client'; // Next.js requires error boundaries to be Client Components

import Button from '@/components/Button';

export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  return (
    <main>
      <h1 className="border-b border-line pb-1 font-serif text-3xl">
        Something went wrong
      </h1>
      <p className="my-4">Wikipedia may not be responding right now.</p>
      <Button onClick={() => retry()}>Try again</Button>
    </main>
  );
}
