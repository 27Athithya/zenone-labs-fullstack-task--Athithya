export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-light-background">
      <div className="text-center">
        <div className="inline-block w-12 h-12 border-4 border-light-outline-variant border-t-light-primary rounded-full animate-spin mb-gutter-md"></div>
        <p className="font-body text-body-md text-light-on-surface-variant">Loading...</p>
      </div>
    </div>
  );
}
