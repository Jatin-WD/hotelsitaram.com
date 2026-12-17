import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { setupSchema } from "@/lib/setup-schema";

export async function POST(request: Request) {
  try {
    const parsed = setupSchema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid setup data" }, { status: 400 });
    const data = parsed.data;
    const existing = await prisma.setting.findUnique({ where: { key: "setup.complete" } });
    if (existing?.value === true) return NextResponse.json({ error: "Setup has already been completed." }, { status: 409 });

    await prisma.$transaction(async (tx) => {
      const passwordHash = await bcrypt.hash(data.adminPassword, 12);
      await tx.user.upsert({ where: { email: data.adminEmail.toLowerCase() }, update: { passwordHash, role: "SUPER_ADMIN" }, create: { email: data.adminEmail.toLowerCase(), passwordHash, role: "SUPER_ADMIN" } });
      await tx.setting.createMany({ data: [
        { key: "property.name", value: data.name }, { key: "property.email", value: data.email }, { key: "property.phone", value: data.phone },
        { key: "property.address", value: data.address }, { key: "property.currency", value: data.currency }, { key: "property.timezone", value: data.timezone },
      ], skipDuplicates: true });
      const categories = [
        { name: "Double Bed Rooms", slug: "double-bed-rooms", count: data.doubleRooms, adultCapacity: 2 },
        { name: "Triple Bed Rooms", slug: "triple-bed-rooms", count: data.tripleRooms, adultCapacity: 3 },
        { name: "Four Bed / Family Rooms", slug: "family-rooms", count: data.familyRooms, adultCapacity: 4 },
      ];
      for (const category of categories) {
        if (!category.count) continue;
        const record = await tx.roomCategory.upsert({ where: { slug: category.slug }, update: { adultCapacity: category.adultCapacity, active: true }, create: { name: category.name, slug: category.slug, adultCapacity: category.adultCapacity } });
        await tx.room.createMany({ data: Array.from({ length: category.count }, (_, index) => ({ number: `${category.slug.slice(0, 2).toUpperCase()}-${String(index + 1).padStart(2, "0")}`, categoryId: record.id })) , skipDuplicates: true });
      }
      await tx.setting.upsert({ where: { key: "setup.complete" }, update: { value: true }, create: { key: "setup.complete", value: true } });
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("setup failed", error);
    return NextResponse.json({ error: "Unable to save setup. Check database connectivity." }, { status: 500 });
  }
}
