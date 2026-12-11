import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-light-background">
      <div className="text-center">
        <h1 className="font-headline text-display-lg text-light-on-surface mb-gutter-sm">404</h1>
        <p className="font-body text-title-lg text-light-on-surface-variant mb-gutter-lg">Page not found</p>
        <p className="font-body text-body-md text-light-on-surface-variant mb-gutter-xl">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/dashboard"
          className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-md bg-light-primary text-light-on-primary font-body text-label-lg shadow-sm hover:opacity-95 transition-opacity"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            home
          </span>
          <span>Go to Dashboard</span>
        </Link>
      </div>
    </div>
  );
}
