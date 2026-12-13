import Link from 'next/link';

export default function CelebrityNotFound() {
  return (
    <main className="p-4">
      <h1>Celebrity not found</h1>
      <p>This person isn&apos;t in WikiFame.</p>
      <Link href="/celebrities">Back to all celebrities</Link>
    </main>
  );
}
