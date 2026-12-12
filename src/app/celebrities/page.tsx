import Link from 'next/link';

export default function CelebritiesPage() {
  return (
    <main>
      <h1>Celebrities</h1>
      <p>Every celebrity in the game, from most to least viewed.</p>
      <Link href="/celebrities/albert-einstein">Albert Einstein</Link>
    </main>
  );
}
