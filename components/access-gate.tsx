"use client";

import { useState, type FormEvent } from "react";

import { Icon } from "@/components/icons";

export function AccessGate() {
  const [code, setCode] = useState("");
  const [error, setError] = useState<string>();
  const [submitting, setSubmitting] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!code.trim() || submitting) return;

    setSubmitting(true);
    setError(undefined);
    try {
      const response = await fetch("/api/access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      if (!response.ok) {
        const body = (await response.json().catch(() => null)) as {
          message?: string;
        } | null;
        throw new Error(body?.message ?? "That access code is not valid.");
      }
      window.location.reload();
    } catch (caught) {
      setError(
        caught instanceof Error ? caught.message : "That access code is not valid.",
      );
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto min-h-screen w-full max-w-[880px] px-5 sm:px-7">
      <header className="flex items-center justify-between gap-5 border-b border-line py-6 sm:py-7">
        <p className="text-[15px] font-medium tracking-[-0.015em] text-copy">
          Negotiation Simulator
        </p>
        <p className="hidden text-xs text-muted sm:block">
          Decision support for difficult conversations
        </p>
      </header>

      <main className="mx-auto max-w-[520px] pb-24 pt-16 sm:pt-24">
        <p className="mb-4 text-xs font-medium text-cyan">Private review demo</p>
        <h1 className="font-display text-[2.55rem] leading-[1.06] font-medium tracking-[-0.04em] text-copy sm:text-[3.35rem]">
          Enter the review code.
        </h1>
        <p className="mt-5 max-w-md text-base leading-7 text-muted">
          This shared code keeps the GPT-5.6 demonstration available to reviewers
          while limiting unauthorized API use.
        </p>

        <form
          onSubmit={submit}
          className="mt-10 rounded-[14px] border border-line bg-panel p-5 shadow-[0_18px_45px_rgba(27,29,26,0.05)] sm:p-6"
        >
          <label htmlFor="access-code" className="text-sm font-medium text-copy">
            Access code
          </label>
          <input
            id="access-code"
            name="access-code"
            type="password"
            autoComplete="current-password"
            value={code}
            onChange={(event) => setCode(event.target.value)}
            aria-describedby={error ? "access-error" : undefined}
            aria-invalid={Boolean(error)}
            className="mt-3 min-h-12 w-full rounded-lg border border-line bg-deep/45 px-4 text-[15px] text-copy outline-none transition focus:border-cyan/55 focus:ring-3 focus:ring-cyan/8"
          />
          {error ? (
            <p id="access-error" role="alert" className="mt-2 text-xs text-danger">
              {error}
            </p>
          ) : null}
          <button
            type="submit"
            disabled={!code.trim() || submitting}
            className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-cyan px-5 text-sm font-medium text-void transition hover:bg-copy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan disabled:cursor-not-allowed disabled:opacity-35"
          >
            {submitting ? "Checking code..." : "Open the demo"}
            {!submitting ? <Icon name="arrow" /> : null}
          </button>
        </form>
      </main>
    </div>
  );
}
