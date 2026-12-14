import type { ReactNode } from "react";

/**
 * Content model for a project page. A project is written once as a
 * ProjectContent object (see src/app/projects/rebot-arm/content.tsx);
 * ProjectPage.tsx decides how it looks.
 */

/** An image. `zoom` makes it open in a lightbox when clicked. */
export interface ImageFields {
  src: string;
  alt: string;
  caption?: ReactNode;
  zoom?: boolean;
}

export type MediaBlock =
  | { kind: "video"; src: string; poster?: string; caption?: ReactNode; autoplay?: boolean }
  | ({ kind: "image" } & ImageFields)
  /**
   * An iframe: a YouTube video (`ratio: "video"`, the default) or a document
   * such as a PDF (`ratio: "document"`, tall).
   */
  | { kind: "embed"; src: string; title: string; ratio?: "video" | "document"; caption?: ReactNode };

export interface LinkItem {
  label: string;
  href: string;
}

export type Block =
  /**
   * A paragraph. A text block with a `label` (for example "Problem", "Fix",
   * "Result") starts a part of the section: the blocks after it belong to
   * that part until the next labelled text block.
   */
  | { kind: "text"; label?: string; body: ReactNode }
  | { kind: "list"; items: ReactNode[] }
  | { kind: "table"; head: string[]; rows: ReactNode[][] }
  /** Images side by side: one column on phones, up to `columns` (default 2) on wider screens. */
  | { kind: "images"; items: ImageFields[]; columns?: 2 | 3 }
  /** A row of links, e.g. "Read the blog post", "GitHub". */
  | { kind: "links"; items: LinkItem[] }
  /** Picture cards that link somewhere, e.g. to interactive viewer pages. */
  | { kind: "gallery"; items: { title: string; href: string; img: string }[] }
  /** Anything else, rendered as given: e.g. an interactive client component. */
  | { kind: "custom"; node: ReactNode }
  | MediaBlock;

export interface ProjectSection {
  title: string;
  /** Start expanded. Defaults to true for the first section only. */
  open?: boolean;
  blocks: Block[];
}

export interface ProjectContent {
  title: string;
  /** One or two sentences under the title. */
  summary: ReactNode;
  hero?: MediaBlock;
  /** Short labelled facts shown near the top, e.g. Goal / Approach / Result. */
  facts?: { label: string; body: ReactNode }[];
  /** Links shown near the top, e.g. GitHub, paper, blog post. */
  links?: LinkItem[];
  /** Optional heading and one-line intro above the numbered sections. */
  sectionsTitle?: string;
  sectionsIntro?: ReactNode;
  sections: ProjectSection[];
}
