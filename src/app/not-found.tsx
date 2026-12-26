import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="page-width flex min-h-screen flex-col items-start justify-center">
      <h1 className="title">This page doesn’t exist</h1>
      <p className="mt-4 text-quiet">The address may have changed, or the link may be wrong.</p>
      <Link href="/" className="button-main mt-8">
        Go to the home page
      </Link>
    </main>
  );
}
