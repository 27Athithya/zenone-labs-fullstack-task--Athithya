'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-light-background">
      <div className="text-center">
        <h1 className="font-headline text-display-lg text-light-error mb-gutter-md">Something went wrong!</h1>
        <p className="font-body text-body-md text-light-on-surface-variant mb-gutter-lg">{error.message}</p>
        <button
          onClick={() => reset()}
          className="inline-flex items-center justify-center px-gutter-lg py-gutter-sm rounded-md bg-light-primary text-light-on-primary font-body text-label-lg shadow-sm"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
