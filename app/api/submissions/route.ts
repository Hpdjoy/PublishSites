import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

// GET: Get all submissions for the current user's pages
export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const submissions = await prisma.formSubmission.findMany({
    where: {
      page: {
        userId: (session.user as any).id,
      },
    },
    include: {
      page: {
        select: { title: true, slug: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(submissions);
}

// POST: Public submission from a published page
export async function POST(request: NextRequest) {
  const body = await request.json();
  const { slug, formData } = body;

  if (!slug || !formData) {
    return NextResponse.json({ error: "Missing slug or form data" }, { status: 400 });
  }

  const page = await prisma.page.findUnique({ where: { slug } });

  if (!page || !page.published) {
    return NextResponse.json({ error: "Page not found or not published" }, { status: 404 });
  }

  const submission = await prisma.formSubmission.create({
    data: {
      pageId: page.id,
      formDataJSON: JSON.stringify(formData),
    },
  });

  return NextResponse.json({ message: "Submission received!", id: submission.id }, { status: 201 });
}
