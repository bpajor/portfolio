import Link from "next/link";
import { PageIntro, SiteFrame } from "../_components/site-frame";
import { JsonLd, breadcrumbJsonLd, pageMetadata } from "../seo";
import { personalProjects, siteSlug } from "./project-presentation";
import { ProjectCard } from "./project-visuals";
import { getPublicProjects } from "./server-projects";

const title = "Projects";
const description = "Personal projects by Błażej Pajor, from an election data API to a tool for reviewing employee payments.";
export const metadata = pageMetadata({ title, description, path: "/projects" });

export default async function ProjectsPage() {
  const projects = personalProjects((await getPublicProjects()) ?? []);
  return (
    <SiteFrame>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: title, path: "/projects" }])} />
      <PageIntro eyebrow="PERSONAL WORK" title={title} body={projects.length === 2 ? "Two projects: an API for exploring election results and a tool for reviewing employee payments." : "Selected personal projects, from data APIs to web applications."} />
      {projects.length > 0
        ? <div className="projects project-index">{projects.map((project) => <ProjectCard key={project.slug} project={project} />)}</div>
        : <p className="site-note">No projects published yet.</p>}
      <p className="site-note small">Curious how this portfolio works? <Link className="textlink" href={`/projects/${siteSlug}`}>About this site →</Link></p>
    </SiteFrame>
  );
}
