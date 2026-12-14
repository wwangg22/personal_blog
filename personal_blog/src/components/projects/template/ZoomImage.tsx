"use client";

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { flushSync } from "react-dom";

/**
 * An image that opens in a lightbox (a native modal <dialog>: focus stays
 * inside, Esc closes). The lightbox has two modes:
 * - "fit": the whole image fits the screen;
 * - "fill": the image is at least the screen width (up to its natural width,
 *   at most 2x the screen) and the dialog scrolls.
 * Clicking the image, or the Zoom in / Fit to screen button, toggles them.
 * Images that would be small when fitted (tall figures) open in "fill".
 * Close button, Esc or a click outside the image closes; page scroll is
 * locked while open and focus returns to the thumbnail.
 */

type Mode = "fit" | "fill";

const TOOLBAR_PX = 56; // h-14
const TOOL_BUTTON =
  "inline-flex items-center gap-2 rounded-full border border-white/30 px-3.5 py-2 text-[0.9375rem] font-medium leading-none text-white outline-none hover:border-white/60 hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white";

function MagnifierIcon({ plus }: { plus: boolean }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true" className="size-4">
      <circle cx="8.5" cy="8.5" r="5.25" />
      <path d={plus ? "M12.5 12.5L17 17M8.5 6v5M6 8.5h5" : "M12.5 12.5L17 17M6 8.5h5"} strokeLinecap="round" />
    </svg>
  );
}

export default function ZoomImage({
  src,
  alt,
  caption,
  eager = false,
}: {
  src: string;
  alt: string;
  caption?: ReactNode;
  eager?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<Mode>("fit");
  const [canZoom, setCanZoom] = useState(true);
  const [naturalW, setNaturalW] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const thumbRef = useRef<HTMLImageElement>(null);

  /** Decide whether zooming helps and which mode to open in, from the image's natural size. */
  const chooseMode = (w: number, h: number) => {
    if (!w || !h) return;
    const wide = window.innerWidth >= 640;
    const availW = window.innerWidth - (wide ? 64 : 24); // px-3 / sm:px-8
    const availH = window.innerHeight - TOOLBAR_PX - (wide ? 32 : 12);
    const fitW = Math.min(w, availW, (availH * w) / h);
    const fillW = Math.max(availW, Math.min(w, availW * 2)); // same rule as the CSS width below
    setNaturalW(w);
    setCanZoom(fillW > fitW * 1.1);
    // Images that are much taller than the screen at full width open zoomed in.
    setMode((availW * h) / w > availH * 1.25 ? "fill" : "fit");
  };

  const openLightbox = () => {
    const thumb = thumbRef.current;
    if (thumb) chooseMode(thumb.naturalWidth, thumb.naturalHeight);
    setOpen(true);
  };

  const close = () => {
    setOpen(false);
    setMode("fit");
  };

  /** Toggle fit/fill. A click keeps the clicked point under the pointer when zooming in. */
  const toggle = (e?: MouseEvent<HTMLImageElement>) => {
    const dialog = dialogRef.current;
    if (!canZoom || !dialog) return;
    if (mode === "fit") {
      const r = e?.currentTarget.getBoundingClientRect();
      flushSync(() => setMode("fill"));
      const img = dialog.querySelector("img");
      if (e && r && img) {
        const nr = img.getBoundingClientRect();
        dialog.scrollTop += nr.top + ((e.clientY - r.top) / r.height) * nr.height - e.clientY;
        dialog.scrollLeft += nr.left + ((e.clientX - r.left) / r.width) * nr.width - e.clientX;
      } else dialog.scrollTo(0, 0);
    } else {
      flushSync(() => setMode("fit"));
      dialog.scrollTo(0, 0);
    }
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !open) return;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTo(0, 0);
    // The page scrolls on <html> (see globals.css), so lock both html and body.
    const html = document.documentElement;
    const prev = [html.style.overflow, document.body.style.overflow];
    html.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      html.style.overflow = prev[0];
      document.body.style.overflow = prev[1];
      if (dialog.open) dialog.close();
    };
  }, [open]);

  const captionNode = caption && (
    <p className="mx-auto mt-3 max-w-[39rem] shrink-0 text-pretty text-center text-[0.9375rem] leading-[1.55] text-stone-300 [&_a]:!text-[#e2a37c] [&_strong]:!text-white">
      {caption}
    </p>
  );

  return (
    <>
      <button
        type="button"
        onClick={openLightbox}
        aria-haspopup="dialog"
        className="group/zoom relative block w-fit max-w-full cursor-zoom-in rounded-lg text-left outline-none focus-visible:ring-2 focus-visible:ring-[#9a4b28] focus-visible:ring-offset-4 focus-visible:ring-offset-stone-50 dark:focus-visible:ring-[#e2a37c] dark:focus-visible:ring-offset-stone-950"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={thumbRef}
          className="block h-auto max-h-[80vh] w-auto max-w-full rounded-lg bg-stone-200 dark:bg-stone-900"
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
        />
        <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-stone-950/70 px-2.5 py-1 text-[0.8125rem] font-medium leading-none text-white transition group-hover/zoom:bg-stone-950/85">
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true" className="size-3.5">
            <circle cx="8.5" cy="8.5" r="5.25" />
            <path d="M12.5 12.5L17 17M8.5 6v5M6 8.5h5" strokeLinecap="round" />
          </svg>
          Enlarge
        </span>
      </button>

      <dialog
        ref={dialogRef}
        aria-label={alt}
        onClose={close}
        onClick={(e) => {
          // Anything that is not the image, the caption or a button counts as the backdrop.
          if (!(e.target as Element).closest("img, p, button")) close();
        }}
        className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none overflow-auto overscroll-contain bg-stone-950 p-0 text-white backdrop:bg-transparent"
      >
        <div className="sticky left-0 top-0 z-10 flex h-14 items-center justify-end gap-2 bg-stone-950/90 px-3 sm:px-5">
          {canZoom && (
            <button type="button" onClick={() => toggle()} className={TOOL_BUTTON}>
              <MagnifierIcon plus={mode === "fit"} />
              {mode === "fit" ? "Zoom in" : "Fit to screen"}
            </button>
          )}
          <button type="button" onClick={close} className={TOOL_BUTTON}>
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true" className="size-4">
              <path d="M5 5l10 10M15 5L5 15" strokeLinecap="round" />
            </svg>
            Close
          </button>
        </div>

        {open &&
          (mode === "fit" ? (
            <div className="flex h-[calc(100%-3.5rem)] flex-col px-3 pb-3 sm:px-8 sm:pb-8">
              <div className="flex min-h-0 flex-1 items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={alt}
                  onClick={toggle}
                  onLoad={(e) => {
                    if (!thumbRef.current?.naturalWidth) chooseMode(e.currentTarget.naturalWidth, e.currentTarget.naturalHeight);
                  }}
                  className={`block max-h-full max-w-full rounded-md object-contain ${canZoom ? "cursor-zoom-in" : ""}`}
                />
              </div>
              {captionNode}
            </div>
          ) : (
            <div className="px-3 pb-8 sm:px-8">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={alt}
                onClick={toggle}
                style={{ width: naturalW ? `max(100%, min(${naturalW}px, 200%))` : "100%" }}
                className="block h-auto max-w-none cursor-zoom-out rounded-md"
              />
              {captionNode}
            </div>
          ))}
      </dialog>
    </>
  );
}
