import Image from 'next/image';

// The parent decides the size and the shape with its own box
export default function CelebrityPhoto({
  name,
  imageUrl,
}: {
  name: string;
  imageUrl: string | null;
}) {
  if (!imageUrl) {
    return null;
  }

  return (
    <Image
      src={imageUrl}
      alt={name}
      fill
      className="object-cover object-top"
      // Wikipedia already resizes the photo. Optimizing it would make our server
      // download every photo, and Wikipedia rate-limits that.
      unoptimized
    />
  );
}
