import { notFound } from "next/navigation";
import { SubsidiaryTemplate } from "@/components/subsidiaries/SubsidiaryTemplate";
import { getSubsidiaryBySlug, getSubsidiarySlugs } from "@/lib/subsidiaries-content";

export async function generateStaticParams() {
  const slugs = await getSubsidiarySlugs();
  return slugs.map((slug) => ({
    slug,
  }));
}

export default async function SubsidiaryPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const data = await getSubsidiaryBySlug(resolvedParams.slug);

  if (!data) {
    notFound();
  }

  return <SubsidiaryTemplate subsidiary={data} />;
}
