import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PublicFooter, PublicHeader } from "@/components/public-header";

export default function BookingConfirmation(){return <><PublicHeader/><main className="container flex min-h-[60vh] items-center justify-center py-20"><section className="max-w-xl text-center"><CheckCircle2 className="mx-auto text-[var(--gold)]" size={46}/><p className="eyebrow mt-7">Booking confirmed</p><h1 className="serif mt-4 text-5xl text-[var(--forest)]">Your stay is on its way.</h1><p className="mt-6 leading-7 text-[var(--muted)]">Your booking reference and payment details will appear here after the booking engine completes confirmation.</p><div className="mt-9 flex justify-center gap-3"><Link href="/manage-booking" className="btn btn-primary">Manage booking <ArrowRight size={15}/></Link><Link href="/" className="btn btn-ghost">Return home</Link></div></section></main><PublicFooter/></>}
