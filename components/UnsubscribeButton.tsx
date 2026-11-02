"use client";

import { useState } from "react";

type Status = "idle" | "working" | "done" | "error";

export default function UnsubscribeButton({ e, t }: { e: string; t: string }) {
  const [status, setStatus] = useState<Status>("idle");

  async function unsubscribe() {
    setStatus("working");
    const params = new URLSearchParams({ e, t });
    const response = await fetch(`/api/unsubscribe?${params}`, {
      method: "POST",
    }).catch(() => null);
    setStatus(response?.ok ? "done" : "error");
  }

  return (
    <div aria-live="polite">
      {status === "done" ? (
        <p className="signup__thanks">
          You&rsquo;re unsubscribed. You won&rsquo;t hear from us again.
        </p>
      ) : (
        <>
          <button
            className="btn btn--solid"
            onClick={unsubscribe}
            disabled={status === "working"}
          >
            {status === "working" ? "Unsubscribing…" : "Unsubscribe"}
          </button>
          {status === "error" && (
            <p className="signup__error" role="alert">
              Something went wrong. Please try again in a moment.
            </p>
          )}
        </>
      )}
    </div>
  );
}
