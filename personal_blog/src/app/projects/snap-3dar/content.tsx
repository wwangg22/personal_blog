import type { ProjectContent } from "@/components/projects/template/types";

const IMAGES = {
  pipeline: "/data/snap/snap.png",
  iterations: "/data/snap/Frame_3.png",
};

const YOUTUBE_ID = "9cUk6gcapfg";
const DEVPOST_URL = "https://devpost.com/software/snapar3d";

const INLINE_LINK =
  "font-medium text-[#9a4b28] underline decoration-1 underline-offset-4 hover:decoration-2 dark:text-[#e2a37c]";

export const snap3dar: ProjectContent = {
  title: "SNAP-AR3D",
  summary: (
    <>
      SnapAR3D uses AR guidance to help you capture optimal photos of an
      object while recording precise camera poses. Those poses are then
      converted into NeRF-compatible matrices and fed into NVIDIA&nbsp;<em>nvdifrec</em> to
      produce detailed 3D reconstructions.
    </>
  ),
  links: [{ label: "View Devpost submission", href: DEVPOST_URL }],
  hero: {
    kind: "embed",
    src: `https://www.youtube.com/embed/${YOUTUBE_ID}`,
    title: "SnapAR3D Demo",
  },
  sections: [
    {
      title: "Project Story",
      blocks: [
        {
          kind: "text",
          body: (
            <>
              Our goal was a pipeline that turns phone videos into textured 3D meshes
              in minutes. By capturing ARKit poses we bypass COLMAP, halving
              reconstruction time, and feed images + poses to NVIDIA NVDiffRec for
              photorealistic output. The whole flow ships as a one-tap iOS app:
              capture → model → GLTF export.
            </>
          ),
        },
        {
          kind: "text",
          body: (
            <>
              This project was developed during the&nbsp;
              <a href="https://www.treehacks.com/" target="_blank" rel="noopener noreferrer" className={INLINE_LINK}>
                TreeHacks
              </a>
              &nbsp;hackathon.
            </>
          ),
        },
      ],
    },
    {
      title: "Technical Details",
      blocks: [
        {
          kind: "text",
          label: "NVDiffRec (img-to-mesh)",
          body: (
            <>
              We built on&nbsp;
              <a
                href="https://nvlabs.github.io/nvdiffrec/"
                target="_blank"
                rel="noopener noreferrer"
                className={INLINE_LINK}
              >
                Nvidia’s NVDiffRec
              </a>
              &nbsp;paper. The original method trains ~1 hour on a V100; we needed
              ~10 minutes on a laptop 3080 while keeping quality high.
            </>
          ),
        },
        {
          kind: "text",
          body: (
            <>
              Early high-res meshes were spiky, so we increased the Laplace-scale
              regularizer to suppress sharp changes between vertices. Because most
              objects are fairly smooth, a larger value—especially early in training—
              produced visibly better results.
            </>
          ),
        },
        {
          kind: "text",
          body: (
            <>
              Tuning resolution + regularizer let us achieve solid reconstructions in
              10 minutes. The loss curve is shown below.
            </>
          ),
        },
        {
          kind: "image",
          src: IMAGES.iterations,
          alt: "Results at different iterations",
          caption: <>Results at different Iterations</>,
        },
        {
          kind: "text",
          body: (
            <>
              The HDR map captures scene lighting; <em>Kd</em>, <em>Korm</em>, and the
              normal map are the recovered object textures.
            </>
          ),
        },
        {
          kind: "text",
          label: "ARKit Built-in SLAM",
          body: <>A standard pipeline overview is shown below.</>,
        },
        {
          kind: "image",
          src: IMAGES.pipeline,
          alt: "Standard pipeline",
        },
        {
          kind: "text",
          body: (
            <>
              Traditionally, users run COLMAP on videos to extract camera poses, but
              it often fails with objects on plain white surfaces because there aren’t
              enough background features to verify transformations.
            </>
          ),
        },
        {
          kind: "text",
          body: (
            <>
              ARKit’s SLAM provides continuous poses, yet its image quality can vary.
              To guarantee crisp frames we built a Swift UI that overlays a tiled
              sphere on the object: users align the camera with each tile until it
              disappears, ensuring uniform, high-quality coverage.
            </>
          ),
        },
        {
          kind: "text",
          body: (
            <>
              Repeating this interaction yields a robust photo set and poses for
              reconstruction. A full demo appears in the video above.
            </>
          ),
        },
      ],
    },
  ],
};
