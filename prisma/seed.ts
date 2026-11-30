import { PrismaClient } from "@prisma/client";
import { experience, projects, skills } from "../lib/data";

const prisma = new PrismaClient();

async function main() {
  await prisma.$transaction([
    prisma.experience.deleteMany(),
    prisma.project.deleteMany(),
    prisma.skillGroup.deleteMany(),
    prisma.experience.createMany({ data: experience }),
    prisma.project.createMany({ data: projects }),
    prisma.skillGroup.createMany({ data: skills }),
  ]);
  console.log("Seeded portfolio content.");
}

main().finally(() => prisma.$disconnect());
