import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

const schema = z.object({
  slug: z.string().trim().regex(/^[a-z0-9-]+$/),
  title: z.string().trim().min(2).max(160),
  status: z.enum(["DRAFT", "PUBLISHED"]),
  seoTitle: z.string().trim().max(160).optional(),
  seoDescription: z.string().trim().max(320).optional(),
  sections: z.array(z.object({ type: z.string().min(1), data: z.record(z.string(), z.unknown()).default({}) })),
});

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user || !["SUPER_ADMIN", "HOTEL_OWNER", "MANAGER", "CONTENT_EDITOR"].includes(user.role)) return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid page data." }, { status: 400 });
  const { id } = await params;
  const data = { ...parsed.data, sections: parsed.data.sections as unknown as Prisma.InputJsonValue, publishedAt: parsed.data.status === "PUBLISHED" ? new Date() : null };
  return NextResponse.json(await prisma.page.update({ where: { id }, data }));
}
