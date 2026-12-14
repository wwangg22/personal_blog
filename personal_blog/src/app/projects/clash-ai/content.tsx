import type { ProjectContent } from "@/components/projects/template/types";

export const clashAi: ProjectContent = {
  title: "Clash Royale AI",
  summary: (
    <>
      A computer-vision-driven, PPO-powered agent that learns to battle in{" "}
      <em>Supercell’s</em> real-time strategy arena — no game API required.
    </>
  ),
  links: [
    { label: "Read the full development blog", href: "/blog/000010" },
    // (Optional) GitHub button — uncomment if / when you open-source
    // { label: "Star on GitHub", href: "https://github.com/yourname/clash-royale-ai" },
  ],
  hero: {
    kind: "embed",
    src: "https://www.youtube.com/embed/v4Sv72j4RCk",
    title: "Clash Royale AI demo",
  },
  sections: [
    {
      title: "Vision first",
      blocks: [
        {
          kind: "text",
          body: (
            <>
              A custom-trained <strong>YOLOv5</strong> model spots troops, towers, elixir and
              current deck cards directly from raw screenshots. To keep labelling sane, I bootstrap
              with <span className="whitespace-nowrap">sprite-based</span> synthetic images, then
              fine-tune on ~1.1 k hand-corrected real frames.
            </>
          ),
        },
        {
          kind: "list",
          items: [
            "2 000 synthetic images for rapid bootstrapping",
            "Domain-randomised colours & noise to fight over-fitting",
            "Separate tiny detector for deck-slot recognition",
          ],
        },
        {
          kind: "image",
          src: "/data/clash/clashroyale_thumbnail.png",
          alt: "Sample detection overlay",
        },
      ],
    },
    {
      title: "Reinforcement learning core",
      blocks: [
        {
          kind: "text",
          body: (
            <>
              State vectors (ResNet-18 features ✚ detections ✚ elixir/deck stats) feed a{" "}
              <strong>PPO</strong> policy that chooses <em>what</em>&nbsp;to play and{" "}
              <em>where</em>&nbsp;to drop it. Illegal actions are masked out in the softmax so
              training isn’t wasted on impossible moves.
            </>
          ),
        },
        {
          kind: "list",
          items: [
            "Discrete action space with dynamic masking",
            "Online self-play on a private CR server",
            "Pluggable reward shaping for aggressive or defensive styles",
          ],
        },
      ],
    },
  ],
};
