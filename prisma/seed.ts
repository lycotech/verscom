import { PrismaClient } from "@prisma/client";
import subsidiaries from "../data/subsidiaries.json";

const prisma = new PrismaClient();

async function main() {
  for (const item of subsidiaries) {
    await prisma.subsidiary.upsert({
      where: { slug: item.slug },
      update: {
        name: item.name,
        tagline: item.tagline,
        category: item.category,
        description: item.description,
        focusTitle: item.focusTitle,
        services: item.services,
        goal: item.goal,
        image: item.image,
      },
      create: {
        slug: item.slug,
        name: item.name,
        tagline: item.tagline,
        category: item.category,
        description: item.description,
        focusTitle: item.focusTitle,
        services: item.services,
        goal: item.goal,
        image: item.image,
      },
    });
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
