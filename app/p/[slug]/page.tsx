import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import PublicPageClient from "./PublicPageClient";

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const page = await prisma.page.findUnique({ where: { slug: params.slug } });
  if (!page) return { title: "Page Not Found" };
  return {
    title: page.title,
    description: `${page.title} - Built with PublishSites`,
  };
}

export default async function PublicPage({ params }: { params: { slug: string } }) {
  const page = await prisma.page.findUnique({
    where: { slug: params.slug },
  });

  if (!page || !page.published) {
    notFound();
  }

  let blocks = [];
  let pageSettings = {};

  try {
    const parsed = JSON.parse(page.contentJSON);
    if (Array.isArray(parsed)) {
      // Legacy format: just blocks array
      blocks = parsed;
    } else {
      // New format: { blocks, pageSettings }
      blocks = parsed.blocks || [];
      pageSettings = parsed.pageSettings || {};
    }
  } catch {
    blocks = [];
  }

  return (
    <PublicPageClient
      blocks={blocks}
      pageTitle={page.title}
      pageSlug={page.slug}
      pageSettings={pageSettings}
    />
  );
}
