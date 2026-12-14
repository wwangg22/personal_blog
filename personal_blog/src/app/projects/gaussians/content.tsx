import type { ProjectContent } from "@/components/projects/template/types";

// Free-look scenes open /projects/gaussians/[slug]; guided flythroughs open
// /projects/gaussians/path_viewer/[slug]. Thumbnails live in /public/data/gaussians.
export const gaussians: ProjectContent = {
  title: "Sora → 3D Gaussian Splats",
  summary: (
    <>
      These scenes start as short <strong>Sora-generated videos</strong>. I extract frames,
      estimate camera motion across the clip, then optimize a{" "}
      <strong>3D Gaussian Splat</strong> scene so it re-renders those frames. The result is a
      lightweight <code>.splat</code> you can explore interactively in the browser.
    </>
  ),
  sections: [
    {
      title: "Free-Look Scenes",
      open: true,
      blocks: [
        {
          kind: "gallery",
          items: [
            { title: "Old Room", href: "/projects/gaussians/old_wc", img: "/data/gaussians/old_wc.png" },
            { title: "Modern Room", href: "/projects/gaussians/modern_wc", img: "/data/gaussians/modern_wc.png" },
            { title: "Dark Room", href: "/projects/gaussians/dark_wc", img: "/data/gaussians/dark_wc.png" },
          ],
        },
      ],
    },
    {
      title: "Guided Flythroughs",
      open: true,
      blocks: [
        {
          kind: "gallery",
          items: [
            { title: "Tree", href: "/projects/gaussians/path_viewer/tree", img: "/data/gaussians/tree.png" },
            { title: "Sand", href: "/projects/gaussians/path_viewer/sand", img: "/data/gaussians/sand.png" },
            { title: "Ruins", href: "/projects/gaussians/path_viewer/ruins", img: "/data/gaussians/ruins.png" },
            { title: "Crystal", href: "/projects/gaussians/path_viewer/crystal", img: "/data/gaussians/crystal.png" },
            { title: "Alleyway", href: "/projects/gaussians/path_viewer/alleyway", img: "/data/gaussians/alleyway.png" },
          ],
        },
      ],
    },
  ],
};
