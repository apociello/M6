import Link from 'next/link';

export default function PageNotFound() {
  return (
    <main>
      <h1 className="border-b border-line pb-1 font-serif text-3xl">Page not found</h1>
      <p className="my-4">WikiFame does not have a page with this exact name.</p>
      <Link href="/" className="text-link hover:underline">
        Play a game instead
      </Link>
    </main>
  );
}
