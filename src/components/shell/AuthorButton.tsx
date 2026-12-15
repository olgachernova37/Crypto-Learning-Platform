"use client";

// Round photo button in the bottom-right corner of the landing page. It opens a small night-sea
// card about the author (same look as the name dialog). Closes with ×, "Close", Escape or a click
// outside; focus goes back to the button.

import { Fragment, useEffect, useId, useRef, useState } from "react";
import { useT } from "@/i18n";

const GITHUB = "https://github.com/olgachernova37";

export function AuthorButton() {
  const all = useT();
  const t = all.author;
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const cardId = useId();

  useEffect(() => {
    if (!open) return;
    closeBtn.current?.focus();
    const close = (refocus: boolean) => {
      setOpen(false);
      if (refocus) button.current?.focus();
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close(true);
    const onDown = (e: PointerEvent) => {
      const el = e.target as Node;
      if (!card.current?.contains(el) && !button.current?.contains(el)) close(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const shut = () => {
    setOpen(false);
    button.current?.focus();
  };

  return (
    <>
      <button
        ref={button}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={cardId}
        aria-label={t.button}
        title={t.button}
        data-testid="author-button"
        className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 size-14 rounded-full bg-light-sky bg-[url(/author/olha-face.webp)] bg-cover bg-center shadow-[0_10px_30px_-8px_rgba(0,0,0,0.6),0_0_24px_-6px_rgba(126,224,240,0.55)] ring-2 ring-light-sky/70 transition-transform hover:scale-105 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#7ee0f0] sm:right-6 sm:bottom-6 sm:size-16"
      >
        <span
          aria-hidden
          className="absolute -right-1 -bottom-1 grid size-6 place-items-center rounded-full bg-seafoam text-[13px] font-extrabold text-deep-ocean italic ring-2 ring-sea-night"
        >
          i
        </span>
      </button>

      {open && (
        <div
          ref={card}
          id={cardId}
          role="dialog"
          aria-labelledby={titleId}
          className="fixed right-4 bottom-[calc(max(1rem,env(safe-area-inset-bottom))+4.5rem)] z-50 max-h-[calc(100dvh-7.5rem)] w-[min(24rem,calc(100vw-2rem))] origin-bottom-right overflow-y-auto rounded-[1.75rem] bg-[linear-gradient(180deg,#0f3350_0%,#081c2e_100%)] px-6 pt-6 pb-4 text-white shadow-[0_30px_80px_-24px_rgba(8,28,46,0.9),0_0_60px_-20px_rgba(126,224,240,0.5)] ring-1 ring-light-sky/15 motion-safe:animate-[author-in_220ms_ease-out] sm:right-6 sm:bottom-28"
        >
          <button
            ref={closeBtn}
            type="button"
            onClick={shut}
            aria-label={t.close}
            className="absolute top-3 right-3 grid size-11 place-items-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white focus-visible:outline-3 focus-visible:outline-light-sky"
          >
            <svg aria-hidden viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          <div className="flex items-center gap-4 pr-10">
            <span className="size-18 shrink-0 overflow-hidden rounded-full bg-[radial-gradient(circle_at_35%_30%,#b7d4e6,#6ba7a0_75%)] ring-2 ring-light-sky/40">
              {/* eslint-disable-next-line @next/next/no-img-element -- small static photo from /public */}
              <img src="/author/olha.webp" alt="" width={72} height={72} className="size-full object-cover object-top" />
            </span>
            <div>
              <p className="text-[13px] font-bold text-light-sky/70">{t.kicker}</p>
              <h2 id={titleId} className="text-[1.3rem] leading-tight font-extrabold">
                {t.name}
              </h2>
              <p className="mt-0.5 text-[14px] font-bold text-[#7ee0f0]">
                {/* each part stays whole; when the role wraps, the dot ends the first line */}
                {t.role.split(" · ").map((part, i, all) => (
                  <Fragment key={i}>
                    <span className="whitespace-nowrap">{i < all.length - 1 ? `${part} ·` : part}</span>
                    {i < all.length - 1 ? " " : null}
                  </Fragment>
                ))}
              </p>
            </div>
          </div>

          <p className="mt-4 text-[15px] leading-relaxed text-light-sky/90">{t.about}</p>
          <p className="mt-3 text-[15px] leading-relaxed text-light-sky/90">{t.project}</p>

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-3">
            <a
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center rounded-full bg-white/8 px-4 text-[15px] font-bold text-white ring-1 ring-light-sky/25 transition hover:bg-white/14 focus-visible:outline-3 focus-visible:outline-light-sky"
            >
              {t.github}
              <span className="sr-only">{all.partners.page.opensInNewTab}</span>
            </a>
            <button
              type="button"
              onClick={shut}
              className="min-h-11 rounded-full px-4 text-[15px] font-bold text-light-sky transition hover:bg-white/10 focus-visible:outline-3 focus-visible:outline-light-sky"
            >
              {t.close}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
