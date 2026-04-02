import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

// GET: Get single page
export async function GET(
  request: NextRequest,
  { params }: { params: { pageId: string } }
) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const page = await prisma.page.findFirst({
    where: {
      id: params.pageId,
      userId: (session.user as any).id,
    },
  });

  if (!page) {
    return NextResponse.json({ error: "Page not found" }, { status: 404 });
  }

  return NextResponse.json(page);
}

// PUT: Update page content or settings
export async function PUT(
  request: NextRequest,
  { params }: { params: { pageId: string } }
) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();

  const page = await prisma.page.updateMany({
    where: {
      id: params.pageId,
      userId: (session.user as any).id,
    },
    data: {
      ...(body.title !== undefined && { title: body.title }),
      ...(body.contentJSON !== undefined && { contentJSON: body.contentJSON }),
      ...(body.published !== undefined && { published: body.published }),
    },
  });

  if (page.count === 0) {
    return NextResponse.json({ error: "Page not found" }, { status: 404 });
  }

  return NextResponse.json({ message: "Updated" });
}

// DELETE: Remove a page
export async function DELETE(
  request: NextRequest,
  { params }: { params: { pageId: string } }
) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const deleted = await prisma.page.deleteMany({
    where: {
      id: params.pageId,
      userId: (session.user as any).id,
    },
  });

  if (deleted.count === 0) {
    return NextResponse.json({ error: "Page not found" }, { status: 404 });
  }

  return NextResponse.json({ message: "Deleted" });
}
