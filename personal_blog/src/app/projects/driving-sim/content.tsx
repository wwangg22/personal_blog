import type { ProjectContent } from "@/components/projects/template/types";

// The old page.tsx here was a copy of an old dynamic /projects/[id] page. It looked up
// params.id, which this static route never has, so it always showed "Project not found".
// There is no driving-sim content in the repo and the page is not listed on /projects,
// so it still shows only that message.
export const drivingSim: ProjectContent = {
  title: "Project not found",
  summary: null,
  sections: [],
};
