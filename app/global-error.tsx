"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error("[Global Error]", error);
  }, [error]);

  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#0a0a0a] px-6 text-center text-white">
        <h2 className="text-2xl font-semibold">Something went wrong</h2>
        <p className="max-w-md text-gray-400">
          A critical error occurred. Please try again.
        </p>
        {error.digest && (
          <p className="text-xs text-gray-500">Error ID: {error.digest}</p>
        )}
        <button
          type="button"
          onClick={() => unstable_retry()}
          className="mt-4 rounded-full bg-[#ffc801] px-6 py-3 text-sm font-semibold text-[#114c5a] transition hover:opacity-90"
        >
          Try again
        </button>
      </body>
    </html>
  );
}
