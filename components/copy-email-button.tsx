"use client";

// "use client" makes this a Client Component: it runs in the browser, so it
// can use state and the clipboard. Everything else on the page is rendered on
// the server and sent as plain HTML.

import { useState } from "react";
import { LuCheck, LuCopy } from "react-icons/lu";

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Some browsers block clipboard access. The email link still works.
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="inline-flex h-9 items-center gap-2 rounded-lg border border-line px-3 text-sm text-muted transition-colors hover:border-accent hover:text-accent"
      >
        {copied ? (
          <LuCheck aria-hidden="true" className="size-4" />
        ) : (
          <LuCopy aria-hidden="true" className="size-4" />
        )}
        {copied ? "Copied" : "Copy"}
      </button>
      {/* Announces the result to screen reader users. */}
      <span role="status" className="sr-only">
        {copied ? "Email address copied" : ""}
      </span>
    </>
  );
}
