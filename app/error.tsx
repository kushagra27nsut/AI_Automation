"use client";

import { useEffect } from "react";

export default function Error({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error("[App Error]", error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
      <h2 className="text-2xl font-semibold text-[var(--foreground)]">
        Something went wrong
      </h2>
      <p className="max-w-md text-[var(--muted)]">
        An unexpected error occurred. Please try again or refresh the page.
      </p>
      {error.digest && (
        <p className="text-xs text-[var(--muted)]">
          Error ID: {error.digest}
        </p>
      )}
      <button
        type="button"
        onClick={() => unstable_retry()}
        className="mt-4 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--ocean)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(255,201,1,0.24)]"
      >
        Try again
      </button>
    </div>
  );
}
