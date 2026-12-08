export function SkipToContent() {
  return (
    <a
      className="absolute left-4 top-4 z-50 -translate-y-[calc(100%+1rem)] rounded-sm bg-text-primary px-4 py-3 text-sm font-medium text-text-inverse focus:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4"
      href="#main-content"
    >
      Skip to main content
    </a>
  );
}
