// app/projects/personal-site/page.tsx
import ProjectPage from "@/components/projects/template/ProjectPage";
import { personalSite } from "./content";

export default function PersonalWebsitePage() {
  return <ProjectPage project={personalSite} />;
}
