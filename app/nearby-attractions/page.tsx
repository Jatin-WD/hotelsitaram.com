import { ArrowUpRight, MapPin } from "lucide-react";
import { PublicFooter, PublicHeader } from "@/components/public-header";

const attractions = [
  { name: "Start with the old town", distance: "A relaxed morning", description: "Wander through local streets, discover small shops and take in the everyday rhythm of the neighbourhood.", href: "/contact" },
  { name: "A taste of the region", distance: "For curious appetites", description: "Ask our team for favourite breakfast spots, family kitchens and the best places for an unhurried meal.", href: "/contact" },
  { name: "Make the most of your day", distance: "Easy local planning", description: "We can help arrange transport, directions and a simple day plan built around your interests.", href: "/contact" },
];

export default function NearbyAttractions() {
  return <><PublicHeader/><main className="container py-20"><p className="eyebrow">Explore the area</p><h1 className="serif mt-4 max-w-3xl text-5xl leading-tight text-[var(--forest)]">The best of the neighbourhood, <em>within reach.</em></h1><p className="mt-6 max-w-2xl leading-7 text-[var(--muted)]">A few easy ways to settle into the area, with thoughtful recommendations from the people who know it best.</p><section className="mt-14 grid gap-6 md:grid-cols-3">{attractions.map((item)=><article key={item.name} className="border border-[var(--line)] bg-white p-7"><MapPin className="text-[var(--gold)]" size={22}/><p className="eyebrow mt-10">{item.distance}</p><h2 className="serif mt-3 text-2xl text-[var(--forest)]">{item.name}</h2><p className="mt-4 text-sm leading-6 text-[var(--muted)]">{item.description}</p><a href={item.href} className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[var(--forest)]">Ask our team <ArrowUpRight size={15}/></a></article>)}</section></main><PublicFooter/></>;
}
