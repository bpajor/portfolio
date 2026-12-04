import type { PublicProject } from "./project-model";

export const electionSlug = "pol-elections-2023-rest-api";
export const paymentSlug = "pay-management-system";
export const siteSlug = "portfolio-platform";

export const siteCase: PublicProject = {
  slug: siteSlug, title: "About this site", eyebrow: "Web",
  summary: "A Next.js frontend, publishing tools and an MCP interface for the same public content.",
  description: "A Next.js frontend, publishing tools and an MCP interface for the same public content.",
  problem: "I wanted somewhere to publish engineering notes and show what I’d built without rebuilding the site for every edit.",
  built: "Separate public reading, authoring and machine-facing entry points. The repo contains a Next.js web app, a Go API and an MCP service.",
  signals: [], stack: ["Next.js", "Go", "PostgreSQL", "MCP"], repoUrl: "https://github.com/bpajor/portfolio"
};

export function projectPresentation(project: PublicProject) {
  switch (project.slug) {
    case electionSlug:
      return {
        title: "Polish election results API", category: "API", label: "Original Swagger screenshot",
        summary: "Structured access to candidates and results from Poland’s 2023 parliamentary election.",
        role: "Personal project", notes: "Original project screenshot and public source", stack: ["NestJS", "TypeScript", "Mongoose"]
      };
    case paymentSlug:
      return {
        title: "Payment Management System", category: "Web", label: "Text case study",
        summary: "An interface for reviewing employee pay, attendance and deductions.",
        role: "Project", notes: "Feature descriptions from the project; no interface screenshots", stack: ["TypeScript", "Express", "EJS"]
      };
    case siteSlug:
      return { title: siteCase.title, category: "Web", label: "Site notes", summary: siteCase.summary, role: "Personal project", notes: "Public source", stack: siteCase.stack };
    default:
      return { title: project.title, category: project.eyebrow, label: "Case study", summary: project.summary, role: "Project", notes: project.signals.join(" · "), stack: project.stack };
  }
}

export function personalProjects(projects: PublicProject[]) {
  const order = [electionSlug, paymentSlug];
  return projects.filter(({ slug }) => slug !== siteSlug).sort((a, b) => {
    const rank = (slug: string) => order.includes(slug) ? order.indexOf(slug) : order.length;
    return rank(a.slug) - rank(b.slug);
  });
}
