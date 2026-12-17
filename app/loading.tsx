export default function GlobalLoading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-cream">
      <div className="relative mb-5 flex h-14 w-14 items-center justify-center">
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-line border-t-ink" />
      </div>
      <p className="text-sm text-fog">Loading...</p>
    </div>
  );
}
