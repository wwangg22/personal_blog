import Link from "next/link";
import type { ReactNode } from "react";
import type { Block, ImageFields, LinkItem, MediaBlock, ProjectContent } from "./types";
import ZoomImage from "./ZoomImage";

/**
 * "Summary first" project page.
 *
 * The top of the page tells the whole story: title, summary, links, hero
 * media and the facts. The numbered sections below are a short list of
 * native <details> rows; the first one (or any with `open: true`) starts
 * expanded, the rest open on demand. Server component; the only client
 * code is ZoomImage.
 */

// One accent colour (muted clay); everything else is warm neutral (stone).
const ACCENT = "text-[#9a4b28] dark:text-[#e2a37c]";
const FOCUS =
  "outline-none focus-visible:ring-2 focus-visible:ring-[#9a4b28] focus-visible:ring-offset-4 focus-visible:ring-offset-stone-50 dark:focus-visible:ring-[#e2a37c] dark:focus-visible:ring-offset-stone-950";
const LABEL = `text-[0.875rem] font-semibold uppercase leading-none tracking-[0.1em] ${ACCENT}`;

const BODY = "text-pretty text-[1.0625rem] leading-[1.7] sm:text-[1.125rem]";
const TEXT_COLUMN = "max-w-[39rem]"; // ~65–72 characters per line at 18px
const MEDIA_COLUMN = "max-w-[52rem]";
/** Links written inside content (text, lists, captions, facts) without their own class. */
const INLINE_LINKS =
  "[&_a:not([class])]:font-medium [&_a:not([class])]:text-[#9a4b28] [&_a:not([class])]:underline [&_a:not([class])]:decoration-1 [&_a:not([class])]:underline-offset-4 [&_a:not([class]):hover]:decoration-2 [&_a:not([class]):focus-visible]:rounded-sm [&_a:not([class]):focus-visible]:outline [&_a:not([class]):focus-visible]:outline-2 [&_a:not([class]):focus-visible]:outline-offset-2 [&_a:not([class]):focus-visible]:outline-[#9a4b28] dark:[&_a:not([class])]:text-[#e2a37c] dark:[&_a:not([class]):focus-visible]:outline-[#e2a37c]";

type HeadingTag = "h2" | "h3" | "h4";

/** A labelled text block starts a part; it runs until the next labelled text block. */
function toParts(blocks: Block[]): { label?: string; blocks: Block[] }[] {
  const parts: { label?: string; blocks: Block[] }[] = [];
  for (const block of blocks) {
    if (block.kind === "text" && block.label) parts.push({ label: block.label, blocks: [block] });
    else if (parts.length === 0) parts.push({ blocks: [block] });
    else parts[parts.length - 1].blocks.push(block);
  }
  return parts;
}

const isExternal = (href: string) => /^https?:\/\//i.test(href);
/** Static files (e.g. a PDF in /public) get a plain <a>, not client-side routing. */
const isFile = (href: string) => /\.[a-z0-9]{2,5}([?#].*)?$/i.test(href);

/** Inline SVG arrows: the ↗ character falls back to a colour emoji on some systems. */
function Arrow({ external, className = "" }: { external: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
      className={`size-3.5 shrink-0 ${className}`}
    >
      <path
        d={external ? "M5 11l6-6M6.5 5H11v4.5" : "M3 8h10M9 4l4 4-4 4"}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SmartLink({ href, className, children }: { href: string; className: string; children: ReactNode }) {
  if (isExternal(href))
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  if (isFile(href))
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

function LinkRow({ items, className = "" }: { items: LinkItem[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-3 ${className}`}>
      {items.map((item, i) => (
        <li key={i}>
          <SmartLink
            href={item.href}
            className={`inline-flex min-h-10 items-center gap-1.5 rounded-full border border-stone-300 px-4 py-2 text-[0.9375rem] font-medium leading-none text-stone-800 transition-colors hover:border-stone-500 hover:text-stone-950 dark:border-stone-700 dark:text-stone-200 dark:hover:border-stone-500 dark:hover:text-white ${FOCUS}`}
          >
            {item.label}
            {isExternal(item.href) && <Arrow external className="text-stone-500 dark:text-stone-400" />}
          </SmartLink>
        </li>
      ))}
    </ul>
  );
}

/** Picture cards linking to other pages; title sits under the image so it reads in both themes. */
function Gallery({ items }: { items: { title: string; href: string; img: string }[] }) {
  return (
    <ul className={`my-10 grid ${MEDIA_COLUMN} gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3`}>
      {items.map((item, i) => (
        <li key={i}>
          <SmartLink href={item.href} className={`group/card block rounded-lg ${FOCUS}`}>
            <span className="block aspect-[16/10] overflow-hidden rounded-lg bg-stone-200 dark:bg-stone-900">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.img}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition duration-300 group-hover/card:scale-[1.03] motion-reduce:transition-none"
              />
            </span>
            <span className="mt-3 flex items-center justify-between gap-3 text-[1rem] font-medium leading-snug text-stone-900 group-hover/card:text-[#9a4b28] dark:text-stone-100 dark:group-hover/card:text-[#e2a37c]">
              {item.title}
              <Arrow
                external={isExternal(item.href)}
                className="text-stone-400 transition group-hover/card:translate-x-0.5 group-hover/card:text-current motion-reduce:transition-none dark:text-stone-500"
              />
            </span>
          </SmartLink>
        </li>
      ))}
    </ul>
  );
}

function Embed({ block, eager }: { block: Extract<MediaBlock, { kind: "embed" }>; eager: boolean }) {
  const loading = eager ? "eager" : "lazy";
  if (block.ratio === "document")
    return (
      <>
        <div className="h-[70vh] max-h-[60rem] min-h-[24rem] overflow-hidden rounded-lg border border-stone-200 bg-stone-100 sm:h-[80vh] dark:border-stone-800 dark:bg-stone-900">
          <iframe src={block.src} title={block.title} loading={loading} className="block h-full w-full" />
        </div>
        <p className="mt-3 text-[0.9375rem] leading-none">
          <a
            href={block.src}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 rounded font-medium ${ACCENT} underline decoration-1 underline-offset-4 hover:decoration-2 ${FOCUS}`}
          >
            Open in a new tab
            <Arrow external />
          </a>
        </p>
      </>
    );
  return (
    <div className="aspect-video overflow-hidden rounded-lg bg-stone-200 dark:bg-stone-900">
      <iframe
        src={block.src}
        title={block.title}
        loading={loading}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="block h-full w-full"
      />
    </div>
  );
}

function Media({
  block,
  className = "",
  eager = false,
}: {
  block: MediaBlock;
  className?: string;
  eager?: boolean;
}) {
  return (
    <figure className={className}>
      {block.kind === "embed" ? (
        <Embed block={block} eager={eager} />
      ) : block.kind === "image" && block.zoom ? (
        <ZoomImage src={block.src} alt={block.alt} caption={block.caption} eager={eager} />
      ) : block.kind === "video" ? (
        block.autoplay ? (
          <video
            className="block w-full rounded-lg bg-stone-200 dark:bg-stone-900"
            src={block.src}
            poster={block.poster}
            autoPlay
            muted
            loop
            playsInline
          />
        ) : (
          <video
            className="block w-full rounded-lg bg-stone-200 dark:bg-stone-900"
            src={block.src}
            poster={block.poster}
            controls
            muted
            loop
            playsInline
            preload="metadata"
          />
        )
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          className="block h-auto max-h-[80vh] w-auto max-w-full rounded-lg bg-stone-200 dark:bg-stone-900"
          src={block.src}
          alt={block.alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
        />
      )}
      {block.caption && (
        <figcaption className="mt-3 max-w-[39rem] text-pretty text-[0.9375rem] leading-[1.6] text-stone-600 dark:text-stone-400">
          {block.caption}
        </figcaption>
      )}
    </figure>
  );
}

/** Images side by side; each cell is a normal figure (caption, zoom). */
function ImageGrid({ items, columns = 2 }: { items: ImageFields[]; columns?: 2 | 3 }) {
  return (
    <div
      className={`my-10 grid ${MEDIA_COLUMN} items-start gap-x-5 gap-y-8 ${
        columns === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2"
      }`}
    >
      {items.map((item, i) => (
        <Media key={i} block={{ kind: "image", ...item }} />
      ))}
    </div>
  );
}

/** Real table on wider screens; on phones each row restacks into labelled lines. */
function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className={`my-10 ${MEDIA_COLUMN} sm:overflow-x-auto`}>
      <table className="w-full border-collapse text-left text-[1rem] leading-[1.55]">
        <thead className="max-sm:hidden">
          <tr className="border-b border-stone-300 dark:border-stone-700">
            {head.map((h, j) => (
              <th
                key={j}
                scope="col"
                className="px-4 pb-3 align-bottom text-[0.875rem] font-semibold leading-[1.4] text-stone-900 first:pl-0 last:pr-0 dark:text-stone-100"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={i}
              className="border-b border-stone-200 dark:border-stone-800 max-sm:block max-sm:py-4 max-sm:first:border-t max-sm:first:border-stone-300 max-sm:dark:first:border-stone-700"
            >
              {row.map((cell, j) =>
                j === 0 ? (
                  <th
                    key={j}
                    scope="row"
                    className="py-3.5 pr-4 align-top font-medium text-stone-900 dark:text-stone-100 max-sm:block max-sm:p-0 max-sm:pb-2"
                  >
                    {cell}
                  </th>
                ) : (
                  <td
                    key={j}
                    data-label={head[j]}
                    className="px-4 py-3.5 align-top last:pr-0 max-sm:block max-sm:p-0 max-sm:pt-2 max-sm:before:block max-sm:before:text-[0.8125rem] max-sm:before:text-stone-500 max-sm:before:content-[attr(data-label)] max-sm:dark:before:text-stone-400"
                  >
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.kind) {
    case "text":
      return <p className={`my-5 ${TEXT_COLUMN}`}>{block.body}</p>;
    case "list":
      return (
        <ul className={`my-5 ${TEXT_COLUMN} list-disc space-y-2 pl-6 marker:text-stone-400 dark:marker:text-stone-600`}>
          {block.items.map((item, i) => (
            <li key={i} className="pl-1">
              {item}
            </li>
          ))}
        </ul>
      );
    case "table":
      return <Table head={block.head} rows={block.rows} />;
    case "links":
      return <LinkRow items={block.items} className={`my-6 ${TEXT_COLUMN}`} />;
    case "images":
      return <ImageGrid items={block.items} columns={block.columns} />;
    case "gallery":
      return <Gallery items={block.items} />;
    case "custom":
      return <div className={`my-10 ${MEDIA_COLUMN}`}>{block.node}</div>;
    default:
      return <Media block={block} className={`my-10 ${MEDIA_COLUMN}`} />;
  }
}

function SectionBody({ blocks, labelTag: LabelTag }: { blocks: Block[]; labelTag: HeadingTag }) {
  return (
    <div className={`${BODY} space-y-12`}>
      {toParts(blocks).map((part, i) => (
        <div key={i}>
          {part.label && (
            <LabelTag className={`mb-5 flex items-center gap-4 ${TEXT_COLUMN} ${LABEL}`}>
              {part.label}
              <span aria-hidden="true" className="h-px flex-1 bg-stone-200 dark:bg-stone-800" />
            </LabelTag>
          )}
          <div className="[&>*:first-child]:mt-0 [&>*:last-child]:mb-0">
            {part.blocks.map((block, j) => (
              <BlockView key={j} block={block} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function Chevron() {
  return (
    <span
      aria-hidden="true"
      className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full border border-stone-300 text-stone-600 transition group-hover:border-stone-500 group-hover:text-stone-900 group-open:rotate-180 motion-reduce:transition-none dark:border-stone-700 dark:text-stone-400 dark:group-hover:border-stone-500 dark:group-hover:text-stone-100"
    >
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" className="size-4">
        <path d="M5 7.5l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export default function ProjectPage({ project }: { project: ProjectContent }) {
  const { title, summary, hero, links, sectionsTitle, sectionsIntro, sections } = project;
  const facts = project.facts ?? [];
  // Hero and facts sit side by side on wide screens; a tall document hero, or
  // a page without facts, gets the full width instead.
  const tallHero = hero?.kind === "embed" && hero.ratio === "document";
  const sideBySide = !!hero && facts.length > 0 && !tallHero;
  const sectionTag: HeadingTag = sectionsTitle ? "h3" : "h2";
  const labelTag: HeadingTag = sectionsTitle ? "h4" : "h3";
  const SectionTag = sectionTag;

  return (
    <main
      className={`min-h-screen bg-stone-50 font-sans text-stone-800 antialiased dark:bg-stone-950 dark:text-stone-300 [&_strong]:font-semibold [&_strong]:text-stone-950 dark:[&_strong]:text-white ${INLINE_LINKS}`}
    >
      <div className="mx-auto max-w-[68rem] px-4 pb-24 pt-6 sm:px-8 sm:pt-10">
        <Link
          href="/projects"
          className={`inline-block rounded text-[0.9375rem] text-stone-600 hover:text-stone-950 dark:text-stone-400 dark:hover:text-white ${FOCUS}`}
        >
          ← Back to projects
        </Link>

        {/* ── Summary: everything a visitor needs on one screen ── */}
        <header className="mt-10 max-w-[48rem] sm:mt-12">
          <h1 className="text-balance font-[ClashDisplay-Semibold] text-[2rem] leading-[1.12] text-stone-950 sm:text-[2.625rem] dark:text-stone-50">
            {title}
          </h1>
          <p className="mt-5 max-w-[40rem] text-pretty text-[1.125rem] leading-[1.6] text-stone-600 sm:text-[1.25rem] dark:text-stone-400">
            {summary}
          </p>
          {links && links.length > 0 && <LinkRow items={links} className="mt-7" />}
        </header>

        {(hero || facts.length > 0) && (
          <div
            className={`mt-10 grid gap-10 sm:mt-12 ${
              sideBySide ? "lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14" : ""
            }`}
          >
            {hero && <Media block={hero} eager />}
            {facts.length > 0 && (
              <dl className={`${TEXT_COLUMN} ${sideBySide ? "lg:max-w-none" : ""} divide-y divide-stone-200 dark:divide-stone-800`}>
                {facts.map((fact, i) => (
                  <div key={i} className="py-5 first:pt-0 last:pb-0">
                    <dt className={LABEL}>{fact.label}</dt>
                    <dd className="mt-2.5 text-pretty text-[1.125rem] leading-[1.55] text-stone-900 sm:text-[1.1875rem] dark:text-stone-100">
                      {fact.body}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        )}

        {/* ── Detail: numbered sections that open on demand ── */}
        {sections.length > 0 && (
          <section className="mt-20 sm:mt-24">
            {(sectionsTitle || sectionsIntro) && (
              <div className="max-w-[40rem]">
                {sectionsTitle && (
                  <h2 className="font-[ClashDisplay-Semibold] text-[1.625rem] leading-[1.2] text-stone-950 sm:text-[1.875rem] dark:text-stone-50">
                    {sectionsTitle}
                  </h2>
                )}
                {sectionsIntro && (
                  <p className={`mt-3 ${BODY} text-stone-600 dark:text-stone-400`}>{sectionsIntro}</p>
                )}
              </div>
            )}

            <div className="mt-8 border-t border-stone-300 dark:border-stone-700">
              {sections.map((section, i) => (
                <details
                  key={i}
                  open={section.open ?? i === 0}
                  className="group border-b border-stone-300 dark:border-stone-700"
                >
                  <summary
                    className={`flex cursor-pointer list-none items-start gap-3 rounded-md py-5 sm:gap-4 sm:py-6 [&::-webkit-details-marker]:hidden ${FOCUS}`}
                  >
                    <span className="w-8 shrink-0 pt-[0.3rem] font-[ClashDisplay-Medium] text-[1rem] tabular-nums text-stone-500 group-open:text-[#9a4b28] sm:w-10 sm:text-[1.0625rem] dark:text-stone-400 dark:group-open:text-[#e2a37c]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <SectionTag className="min-w-0 flex-1 pt-px font-[ClashDisplay-Medium] text-[1.1875rem] leading-[1.35] text-stone-900 sm:text-[1.375rem] dark:text-stone-100">
                      {section.title}
                    </SectionTag>
                    <Chevron />
                  </summary>
                  <div className="pb-14 pt-2 sm:pb-16 sm:pl-14">
                    <SectionBody blocks={section.blocks} labelTag={labelTag} />
                  </div>
                </details>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
