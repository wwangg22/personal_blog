import type { ProjectContent } from "@/components/projects/template/types";

// The old page.tsx here was a copy of an old dynamic /projects/[id] page. It looked up
// params.id, which this static route never has, so it always showed "Project not found".
// The title, summary and image below are this project's card on /projects (ProjectBody.tsx).
export const diffractionAnalysis: ProjectContent = {
  title: "Diffraction Grating Analysis",
  summary: "Python scripts that quantify grating images for optical research.",
  hero: {
    kind: "image",
    src: "/data/thumbnails/diff_thumbnail.jpg",
    alt: "Diffraction Grating Analysis",
  },
  sections: [],
};
