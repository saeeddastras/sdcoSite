import { getAllProjectsAdmin } from "@/services/project.service";
import { ProjectsManager } from "@/components/admin/ProjectsManager";

export const dynamic = "force-dynamic";

export default async function AdminProjectsPage() {
  const projects = await getAllProjectsAdmin();
  return <ProjectsManager initialProjects={projects} />;
}
