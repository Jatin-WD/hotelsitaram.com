import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function NotFound() {
  return <main className="flex min-h-screen items-center justify-center bg-[var(--ivory)] px-6 text-center"><div className="max-w-xl"><p className="eyebrow">404 · Page not found</p><h1 className="serif mt-5 text-6xl text-[var(--forest)]">A quiet detour.</h1><p className="mt-6 leading-7 text-[var(--muted)]">This page is not available or may have moved. Return to the property homepage or start a new booking.</p><div className="mt-9 flex justify-center gap-3"><Link href="/" className="btn btn-ghost"><ArrowLeft size={15}/> Homepage</Link><Link href="/booking" className="btn btn-primary">Book your stay <ArrowRight size={15}/></Link></div></div></main>;
}
