import Link from 'next/link';

export default function CelebritiesLayout({ children }: LayoutProps<'/celebrities'>) {
  return (
    <>
      <div className="flex flex-wrap justify-between gap-2 px-4">
        <Link href="/celebrities">All celebrities</Link>
        <p>Views from English Wikipedia, last 30 days</p>
      </div>
      {children}
    </>
  );
}
