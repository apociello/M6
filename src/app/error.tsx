'use client'; // Next.js requires error boundaries to be Client Components

export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  return (
    <main className="p-4">
      <h1>Something went wrong</h1>
      <p>Wikipedia may not be responding right now.</p>
      <button onClick={() => retry()}>Try again</button>
    </main>
  );
}
