"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

import { RotateCw } from "@/components/icons";

import { Button } from "./Button";

type ErrorMessageProps = {
  title?: string;
  message?: string;
  /** Custom retry action. Defaults to reloading the page's data. */
  onRetry?: () => void;
};

/**
 * Friendly error with a retry button (GC-05.2). Never show raw error text
 * or an empty area when data fails to load.
 */
export function ErrorMessage({
  title = "Something went wrong",
  message = "We couldn’t load this section. Please try again.",
  onRetry,
}: ErrorMessageProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const retry = () => {
    if (onRetry) return onRetry();
    startTransition(() => router.refresh());
  };

  return (
    <div
      role="alert"
      className="flex flex-col items-center gap-gutter-sm rounded border border-border-subtle bg-surface-container p-gutter-xl text-center"
    >
      <p className="font-title text-title-md text-on-surface">{title}</p>
      <p className="font-body text-body-md text-on-surface-muted">{message}</p>
      <Button variant="secondary" onClick={retry} disabled={pending} className="mt-gutter-md">
        <RotateCw className={`size-4 ${pending ? "animate-spin" : ""}`} aria-hidden />
        {pending ? "Retrying…" : "Try again"}
      </Button>
    </div>
  );
}
