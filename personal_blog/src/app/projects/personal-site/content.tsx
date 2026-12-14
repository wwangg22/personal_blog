import type { ProjectContent } from "@/components/projects/template/types";

export const personalSite: ProjectContent = {
  title: "Personal Website",
  summary: (
    <>
      A full‑stack <strong>Next.js</strong> site deployed on <strong>AWS</strong>, featuring an
      interactive <em>3D&nbsp;Garage</em> built with <strong>Three.js</strong>, a custom blog CMS
      and secure JWT‑powered admin auth.
    </>
  ),
  links: [
    { label: "Read the dev story", href: "/blog/000011" /* TODO: link to your full blog post */ },
    // (Optional) GitHub button — uncomment if / when you open‑source
    // { label: "Star on GitHub", href: "https://github.com/yourname/personal-website" },
  ],
  // TODO: replace src with a real screenshot of your homepage
  hero: {
    kind: "image",
    src: "/data/personal/landing_page.jpg",
    alt: "Personal website homepage screenshot",
  },
  sections: [
    {
      title: "Immersive 3D Garage",
      blocks: [
        {
          kind: "text",
          body: (
            <>
              Explore <strong>SolidWorks</strong> models of past projectws in an interactive
              Three.js scene. Users can orbit, zoom and toggle exploded views for a deep dive into
              the mechanics.
            </>
          ),
        },
        {
          kind: "embed",
          src: "https://www.youtube.com/embed/cWZLOO-3l6M",
          title: "3D Garage demo",
        },
      ],
    },
    {
      title: "Serverless Stack",
      blocks: [
        {
          kind: "text",
          body: (
            <>
              Built with <strong>Next.js</strong>, deployed via <strong>SST</strong> to
              AWS&nbsp;CloudFront + Lambda@Edge. Assets live in S3 while using{" "}
              <strong>DynamoDB</strong> for super‑low latency worldwide.
            </>
          ),
        },
      ],
    },
    {
      title: "Custom Blog CMS",
      open: true,
      blocks: [
        {
          kind: "text",
          body: (
            <>
              A Markdown‑friendly WYSIWYG editor (admin‑only) lets me publish new posts on the
              fly. Auth is secured with <strong>JWT</strong> tokens stored in cookies.
            </>
          ),
        },
        {
          kind: "embed",
          src: "https://www.youtube.com/embed/bXy2Gf0HGqI",
          // The old page titled this iframe "3D Garage demo" too; this is the video's YouTube title.
          title: "WYSIWYG editor + JSON webtoken auth demo",
        },
      ],
    },
  ],
};
