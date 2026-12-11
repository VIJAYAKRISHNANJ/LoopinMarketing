import Image from "next/image";
import Link from "next/link";

import { site } from "@/lib/site";

/**
 * The LoopIn infinity mark.
 * TEMPORARY: public/brand/logo-mark.png was cut from a screenshot of the live
 * site. Replace it with the original logo file and run `npm run brand:assets`.
 */
export function LogoMark({ className = "h-7 w-auto" }: { className?: string }) {
  return (
    <Image
      src="/brand/logo-mark.png"
      alt=""
      width={240}
      height={102}
      priority
      className={className}
    />
  );
}

/** Header/footer logo: mark + wordmark, laid out as in the Stitch header. */
export function Logo({ className = "", onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label={`${site.name}, home`}
      className={`flex min-h-11 shrink-0 items-center gap-gutter-sm ${className}`}
    >
      <LogoMark />
      <span className="font-headline text-title-md tracking-tight text-on-surface">
        LOOPIN <span className="font-normal text-on-surface-muted">MARKETING</span>
      </span>
    </Link>
  );
}
