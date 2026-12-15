import Link from 'next/link';

export default function CelebrityNotFound() {
  return (
    <>
      <h1 className="border-b border-line pb-1 font-serif text-3xl">
        Celebrity not found
      </h1>
      <p className="my-4">This person isn&apos;t famous enough for WikiFame.</p>
      <Link href="/celebrities" className="text-link hover:underline">
        Back to all celebrities
      </Link>
    </>
  );
}
