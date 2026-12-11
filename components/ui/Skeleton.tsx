/**
 * Loading block (GC-05.1). Give it the same size as the content it stands in
 * for, so nothing jumps when the content arrives.
 */
export function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`animate-pulse rounded bg-surface-elevated ${className}`} />
  );
}

/** Skeleton shaped like a blog card: image, meta line, title and excerpt. */
export function CardSkeleton() {
  return (
    <div aria-hidden="true" className="flex flex-col gap-gutter-md">
      <Skeleton className="aspect-[16/10] w-full" />
      <Skeleton className="h-4 w-40" />
      <Skeleton className="h-7 w-4/5" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-2/3" />
    </div>
  );
}
