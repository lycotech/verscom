import "server-only";

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import defaultSubsidiaries from "@/data/subsidiaries.json";

export interface Subsidiary {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  description: string;
  focusTitle: string;
  services: string[];
  goal: string;
  image: string;
}

const UPLOAD_DIR_PATH = path.join(process.cwd(), "public", "uploads", "subsidiaries");

function isSubsidiary(value: unknown): value is Subsidiary {
  if (!value || typeof value !== "object") {
    return false;
  }

  const record = value as Record<string, unknown>;
  return (
    typeof record.slug === "string" &&
    typeof record.name === "string" &&
    typeof record.tagline === "string" &&
    typeof record.category === "string" &&
    typeof record.description === "string" &&
    typeof record.focusTitle === "string" &&
    Array.isArray(record.services) &&
    record.services.every((service) => typeof service === "string") &&
    typeof record.goal === "string" &&
    typeof record.image === "string"
  );
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

function toSubsidiary(record: {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  description: string;
  focusTitle: string;
  services: Prisma.JsonValue;
  goal: string;
  image: string;
}): Subsidiary {
  const normalizedServices = isStringArray(record.services) ? record.services : [];

  return {
    slug: record.slug,
    name: record.name,
    tagline: record.tagline,
    category: record.category,
    description: record.description,
    focusTitle: record.focusTitle,
    services: normalizedServices,
    goal: record.goal,
    image: record.image,
  };
}

function getFallbackSubsidiaries(): Subsidiary[] {
  if (!Array.isArray(defaultSubsidiaries) || !defaultSubsidiaries.every(isSubsidiary)) {
    throw new Error("Invalid fallback subsidiaries data format.");
  }

  return defaultSubsidiaries;
}

async function readSubsidiariesFromDb(): Promise<Subsidiary[]> {
  const rows = await prisma.subsidiary.findMany({
    orderBy: { id: "asc" },
    select: {
      slug: true,
      name: true,
      tagline: true,
      category: true,
      description: true,
      focusTitle: true,
      services: true,
      goal: true,
      image: true,
    },
  });

  if (rows.length === 0) {
    return getFallbackSubsidiaries();
  }

  return rows.map(toSubsidiary);
}

function canUseDatabase(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

export async function getSubsidiaries(): Promise<Subsidiary[]> {
  if (!canUseDatabase()) {
    return getFallbackSubsidiaries();
  }

  return readSubsidiariesFromDb();
}

export async function getSubsidiaryBySlug(slug: string): Promise<Subsidiary | undefined> {
  const subsidiaries = await getSubsidiaries();
  return subsidiaries.find((item) => item.slug === slug);
}

export async function getSubsidiarySlugs(): Promise<string[]> {
  const subsidiaries = await getSubsidiaries();
  return subsidiaries.map((item) => item.slug);
}

export async function updateSubsidiary(
  slug: string,
  updates: Partial<Omit<Subsidiary, "slug">>,
): Promise<Subsidiary | undefined> {
  if (!canUseDatabase()) {
    return undefined;
  }

  const existing = await prisma.subsidiary.findUnique({
    where: { slug },
    select: {
      slug: true,
      name: true,
      tagline: true,
      category: true,
      description: true,
      focusTitle: true,
      services: true,
      goal: true,
      image: true,
    },
  });

  if (!existing) {
    return undefined;
  }

  const updated = await prisma.subsidiary.update({
    where: { slug },
    data: {
      name: updates.name,
      tagline: updates.tagline,
      category: updates.category,
      description: updates.description,
      focusTitle: updates.focusTitle,
      services: updates.services,
      goal: updates.goal,
      image: updates.image,
    },
    select: {
      slug: true,
      name: true,
      tagline: true,
      category: true,
      description: true,
      focusTitle: true,
      services: true,
      goal: true,
      image: true,
    },
  });

  return toSubsidiary(updated);
}

function inferImageExtension(file: File): string {
  const fromName = file.name.split(".").pop()?.toLowerCase();
  if (fromName && /^[a-z0-9]+$/.test(fromName)) {
    return fromName;
  }

  if (file.type === "image/png") return "png";
  if (file.type === "image/webp") return "webp";
  if (file.type === "image/gif") return "gif";
  return "jpg";
}

export async function storeSubsidiaryImage(file: File, slug: string): Promise<string> {
  await mkdir(UPLOAD_DIR_PATH, { recursive: true });

  const ext = inferImageExtension(file);
  const safeSlug = slug.replace(/[^a-z0-9-]/gi, "").toLowerCase();
  const fileName = `${safeSlug}-${Date.now()}.${ext}`;
  const destination = path.join(UPLOAD_DIR_PATH, fileName);

  const arrayBuffer = await file.arrayBuffer();
  await writeFile(destination, Buffer.from(arrayBuffer));

  return `/uploads/subsidiaries/${fileName}`;
}
