import type { ProjectContent } from "@/components/projects/template/types";

const MEDIA = "/data/garry"; // files live in /public/data/garry

export const garryRl: ProjectContent = {
  title: "RL Adventures with Garry",
  summary: (
    <>
      From SolidWorks CAD&nbsp;➜ MuJoCo simulation&nbsp;➜ TD3 training — chasing a stable
      bipedal gait on a custom-built robot.
    </>
  ),
  links: [{ label: "Read the full build log", href: "/blog/000009" }],
  hero: {
    kind: "image",
    src: `${MEDIA}/garry_thumbnail.gif`,
    alt: "Semi-successful walk",
  },
  sections: [
    {
      title: "Getting Garry into MuJoCo",
      blocks: [
        {
          kind: "text",
          body: (
            <>
              SolidWorks assemblies were converted to <code>.urdf</code> and then to MuJoCo XML.
              Passive joints weren’t preserved, so I exported <em>two&nbsp;variants</em> of the
              model, measured the offsets, and stitched them back together with{" "}
              <strong>&lt;equality&nbsp;joint&nbsp;…/&gt;</strong> tags.
            </>
          ),
        },
        {
          kind: "list",
          items: [
            "Dual-export trick for passive joint coordinates",
            "Custom script to patch equality joints in XML",
            "One-to-one sensor mapping for MuJoCo logs",
          ],
        },
        { kind: "image", src: `${MEDIA}/model.jpg`, alt: "Garry robot model overlay" },
        { kind: "image", src: `${MEDIA}/mujoco.gif`, alt: "CAD to MuJoCo" },
      ],
    },
    {
      title: "TD3 + Reward Shaping",
      blocks: [
        {
          kind: "text",
          body: (
            <>
              A lightweight MuJoCo wrapper mimics OpenAI&nbsp;Gym’s <code>step()</code> API.
              Experience is stored in a replay buffer and optimised with <strong>TD3</strong>.
              Most of the iteration happened in&nbsp;reward design:
            </>
          ),
        },
        {
          kind: "list",
          items: [
            <>
              Phase&nbsp;1 — reward <em>Δx</em> only ⇒ learned to jump
            </>,
            <>Phase&nbsp;2 — add upright penalty ⇒ cautious one-leg hop</>,
            <>Phase&nbsp;3 — ankle joint&nbsp;→ ball joint hack ⇒ baby-steps</>,
          ],
        },
        {
          kind: "text",
          body: (
            <>
              After fine-tuning the weights, Garry produced a <em>semi-successful</em> walk in sim
              — but the real servos couldn’t handle torque control, so deployment awaits a new
              hardware build.
            </>
          ),
        },
        { kind: "image", src: `${MEDIA}/walk.gif`, alt: "TD3 training graph" },
      ],
    },
  ],
};
