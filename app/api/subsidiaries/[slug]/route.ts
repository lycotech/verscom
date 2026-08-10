import {
  getSubsidiaryBySlug,
  storeSubsidiaryImage,
  updateSubsidiary,
} from "@/lib/subsidiaries-content";

export const runtime = "nodejs";

function isAuthorized(request: Request): boolean {
  const expectedKey = process.env.ADMIN_API_KEY;
  if (!expectedKey) {
    return true;
  }

  const providedKey = request.headers.get("x-admin-key");
  return providedKey === expectedKey;
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const subsidiary = await getSubsidiaryBySlug(slug);

  if (!subsidiary) {
    return Response.json({ message: "Subsidiary not found" }, { status: 404 });
  }

  return Response.json({ subsidiary });
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  if (!isAuthorized(request)) {
    return Response.json({ message: "Unauthorized" }, { status: 401 });
  }

  const { slug } = await params;
  const formData = await request.formData();
  const existing = await getSubsidiaryBySlug(slug);

  if (!existing) {
    return Response.json({ message: "Subsidiary not found" }, { status: 404 });
  }

  const name = String(formData.get("name") ?? "").trim();
  const tagline = String(formData.get("tagline") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const focusTitle = String(formData.get("focusTitle") ?? "").trim();
  const goal = String(formData.get("goal") ?? "").trim();
  const servicesRaw = String(formData.get("services") ?? "").trim();
  const imageUrl = String(formData.get("image") ?? "").trim();

  let image = imageUrl || existing.image;
  const imageFile = formData.get("imageFile");
  if (imageFile instanceof File && imageFile.size > 0) {
    image = await storeSubsidiaryImage(imageFile, slug);
  }

  const services = servicesRaw
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);

  const updated = await updateSubsidiary(slug, {
    name: name || existing.name,
    tagline: tagline || existing.tagline,
    category: category || existing.category,
    description: description || existing.description,
    focusTitle: focusTitle || existing.focusTitle,
    goal: goal || existing.goal,
    services: services.length > 0 ? services : existing.services,
    image,
  });

  if (!updated) {
    return Response.json(
      { message: "Database is not configured. Set DATABASE_URL and run migrations." },
      { status: 503 },
    );
  }

  return Response.json({ subsidiary: updated });
}
