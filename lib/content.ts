import { prisma } from "./prisma";
import { experience, projects, skills } from "./data";

// Reads from PostgreSQL via Prisma; falls back to lib/data.ts if the DB is
// unreachable or empty, so the site never renders blank.
export async function getContent() {
  try {
    const [e, p, s] = await Promise.all([
      prisma.experience.findMany({ orderBy: { order: "asc" } }),
      prisma.project.findMany({ orderBy: { order: "asc" } }),
      prisma.skillGroup.findMany({ orderBy: { order: "asc" } }),
    ]);
    if (e.length && p.length && s.length) return { experience: e, projects: p, skills: s };
  } catch {
    /* DB not configured yet */
  }
  return { experience, projects: projects.map((x) => ({ ...x })), skills };
}
