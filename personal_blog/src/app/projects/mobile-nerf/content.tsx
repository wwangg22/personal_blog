import type { ProjectContent } from "@/components/projects/template/types";

// The template does not style links inside paragraphs, so give them the accent colour.
const LINK =
  "font-medium text-[#9a4b28] underline decoration-1 underline-offset-4 hover:decoration-2 dark:text-[#e2a37c]";
const SOURCE = "https://github.com/wwangg22/torch-ngp/";

export const mobileNerf: ProjectContent = {
  title: "Instant-NGP Mobile NeRF Demos",
  summary: (
    <>
      <strong>Result&nbsp;→</strong> a full MobileNeRF trains from scratch in ≈ 5 h on a single
      consumer end GPU (≈ 2 h continuous, 2 h binarised, 1 h bake).
    </>
  ),
  links: [{ label: "GitHub", href: SOURCE }],
  sections: [
    {
      // Each card opens the viewer at /projects/mobile-nerf/[slug].
      title: "Demos",
      open: true,
      blocks: [
        {
          kind: "gallery",
          items: [
            { title: "My Car", href: "/projects/mobile-nerf/car_nobg", img: "/data/car.jpg" },
            { title: "Me", href: "/projects/mobile-nerf/william", img: "/data/william.jpg" },
            { title: "study session", href: "/projects/mobile-nerf/noco9", img: "/data/study_sesh.jpg" },
          ],
        },
      ],
    },
    {
      title: "Technical Details",
      blocks: [
        {
          kind: "text",
          body: (
            <>
              The original&nbsp;
              <a href="https://mobile-nerf.github.io/" target="_blank" rel="noopener noreferrer" className={LINK}>
                MobileNeRF&nbsp;paper
              </a>
              &nbsp;represents a scene as a <em>fixed-topology</em> triangle mesh whose per-face
              textures store an <strong>8-D learned feature vector</strong> plus a binary opacity
              mask. At render time the mesh is rasterised with a conventional Z-buffer, and a tiny,
              view-dependent MLP embedded in the fragment shader converts those features into final
              pixel colours. Training happens in three stages: (1)&nbsp;continuous vertex/feature
              optimisation, (2)&nbsp;opacity binarisation with a straight-through estimator, and
              (3)&nbsp;baking everything into an OBJ&nbsp;+ texture atlas so the scene ships as{" "}
              <code>OBJ&nbsp;+ PNGs&nbsp;+ 2-layer&nbsp;MLP</code>.
            </>
          ),
        },
        {
          kind: "list",
          items: [
            <>
              <strong>Instant-NGP hash encoding.</strong> Swapped MobileNeRF’s plain MLPs for the
              multiresolution&nbsp;hash grid from&nbsp;
              <a href="https://github.com/ashawkey/torch-ngp" target="_blank" rel="noopener noreferrer" className={LINK}>
                ash-awkey’s torch-ngp
              </a>
              . The hash encoder delivers high-frequency detail with far fewer parameters, and
              Tiny-CUDA-NN kernels give a <em>6–8 ×</em> speed-up in the first optimisation stage.
            </>,
            <>
              <strong>CUDA / PyTorch rewrite.</strong> The Google prototype is written in JAX; I
              re-implemented every stage with PyTorch&nbsp;+ tiny-cuda-nn so it trains on commodity
              NVIDIA GPUs without TPU/JAX tooling.
            </>,
            <>
              <strong>Opacity-first ray marcher.</strong> Instant-NGP is density-based by default,
              whereas MobileNeRF expects alpha values. I patched the ray-marcher and loss to predict
              opacity directly, avoiding an extra σ→α conversion and keeping baked textures
              compatible with the WebGL viewer.
            </>,
          ],
        },
        {
          kind: "text",
          body: (
            <>
              I have forked the instant-ngp repo, and implemented my training scripts there. Source
              code is below!
            </>
          ),
        },
        { kind: "links", items: [{ label: "GitHub", href: SOURCE }] },
      ],
    },
  ],
};
