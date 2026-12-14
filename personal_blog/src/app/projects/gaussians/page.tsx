// app/projects/gaussians/page.tsx
import ProjectPage from "@/components/projects/template/ProjectPage";
import { gaussians } from "./content";

export default function GaussiansGalleryPage() {
  return <ProjectPage project={gaussians} />;
}
