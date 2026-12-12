export default async function CelebrityPage({
  params,
}: PageProps<'/celebrities/[slug]'>) {
  const { slug } = await params;

  return (
    <main>
      <h1>{slug}</h1>
      <p>Photo, views and a short bio will go here.</p>
    </main>
  );
}
