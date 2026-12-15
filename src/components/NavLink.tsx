'use client';

// Client Component: only the browser knows the current path after navigating,
// because the root layout isn't rendered again

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function NavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  // Exact match: on a celebrity's page, "Celebrities" stays a link to go back
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      aria-current={isActive ? 'page' : undefined}
      className={`flex min-h-11 items-center border-b-2 px-3 text-sm ${
        isActive ? 'border-ink text-ink' : 'border-transparent text-link hover:underline'
      }`}
    >
      {children}
    </Link>
  );
}
