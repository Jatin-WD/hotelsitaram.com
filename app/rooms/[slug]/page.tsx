import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Check, Users } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { PublicFooter, PublicHeader } from "@/components/public-header";

export const dynamic = "force-dynamic";

export default async function RoomDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = await prisma.roomCategory.findUnique({ where: { slug }, include: { rooms: { where: { status: "ACTIVE" }, select: { id: true } } } });
  if (!category || !category.active) notFound();
  return <><PublicHeader/><main><section className="bg-[var(--forest)] py-20 text-white"><div className="container"><p className="eyebrow">Room details</p><h1 className="serif mt-5 max-w-3xl text-6xl">{category.name}</h1><p className="mt-6 max-w-2xl text-white/75">{category.description ?? "A considered room designed for restful stays and easy mornings."}</p></div></section><section className="container grid gap-12 py-16 md:grid-cols-[1.3fr_.7fr]"><div><h2 className="serif text-4xl text-[var(--forest)]">Everything you need for a comfortable stay.</h2><p className="mt-6 leading-7 text-[var(--muted)]">Room information, policies and amenities are managed by the property team. Availability is checked against individual physical rooms for your selected dates.</p><div className="mt-10 grid gap-4 sm:grid-cols-2"><div className="flex gap-3 border border-[var(--line)] bg-white p-5"><Users className="text-[var(--gold)]" size={20}/><span><strong className="block">Capacity</strong><small className="text-[var(--muted)]">Up to {category.adultCapacity} adults</small></span></div><div className="flex gap-3 border border-[var(--line)] bg-white p-5"><Check className="text-[var(--gold)]" size={20}/><span><strong className="block">Availability</strong><small className="text-[var(--muted)]">{category.rooms.length} active rooms</small></span></div></div></div><aside className="h-fit border border-[var(--line)] bg-white p-7"><p className="eyebrow">From</p><p className="serif mt-2 text-4xl text-[var(--forest)]">₹{Math.round(category.basePrice/100).toLocaleString("en-IN")}</p><p className="mt-1 text-sm text-[var(--muted)]">per night · taxes configured at checkout</p><Link href="/booking" className="btn btn-primary mt-7 w-full">Check availability <ArrowRight size={15}/></Link></aside></section></main><PublicFooter/></>;
}
