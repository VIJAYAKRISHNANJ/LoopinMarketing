import { LogoMark } from "@/components/Logo";

/**
 * Branded stand-in for a missing image (GC-05.3, API-07): never a broken image
 * icon. Decorative, so it's hidden from screen readers.
 */
export function PlaceholderImage({ className = "aspect-[16/10]" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`flex w-full items-center justify-center rounded border border-border-subtle bg-surface-container ${className}`}
    >
      <LogoMark className="h-10 w-auto opacity-50" />
    </div>
  );
}
