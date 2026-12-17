import Link from "next/link";
import { BarChart3, BedDouble, CalendarDays, ClipboardList, CreditCard, FileText, LayoutDashboard, LogOut, PanelsTopLeft, Settings, SprayCan, UserCog, Users } from "lucide-react";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";

const items = [
  ["Overview", "/admin", LayoutDashboard], ["Reservations", "/admin/reservations", ClipboardList], ["Booking calendar", "/admin/calendar", CalendarDays], ["Rooms", "/admin/rooms", BedDouble], ["Housekeeping", "/admin/housekeeping", SprayCan], ["Guests", "/admin/guests", Users], ["Payments", "/admin/payments", CreditCard], ["Invoices", "/admin/invoices", FileText], ["Staff", "/admin/staff", UserCog], ["Pages", "/admin/pages", PanelsTopLeft], ["Reports", "/admin/reports", BarChart3], ["Settings", "/admin/settings", Settings],
] as const;

export default async function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const user = await getCurrentUser();
  // Temporary local preview access. Production continues to require a real session.
  if (!user && process.env.NODE_ENV === "production") redirect("/login");
  return <div className="min-h-screen bg-[#f6f7f5] text-[#202723] lg:flex"><aside className="w-full bg-[#193c35] text-white lg:min-h-screen lg:w-64 lg:shrink-0"><div className="flex items-center justify-between px-6 py-6"><span className="serif text-xl">YOUR HOTEL<span className="text-[#b49a68]">.</span></span><span className="text-[10px] uppercase tracking-[.18em] text-white/45">Admin</span></div><nav className="flex gap-1 overflow-x-auto px-3 pb-4 lg:block lg:space-y-1 lg:px-4">{items.map(([label, href, Icon]) => <Link key={href} href={href} className="flex shrink-0 items-center gap-3 rounded px-3 py-2.5 text-sm text-white/70 transition hover:bg-white/10 hover:text-white"><Icon size={17}/>{label}</Link>)}</nav><div className="hidden border-t border-white/10 px-7 py-5 text-xs text-white/50 lg:block"><p>Signed in as</p><p className="mt-1 text-white/80">Property administrator</p><button className="mt-6 flex items-center gap-2 hover:text-white"><LogOut size={14}/> Sign out</button></div></aside><section className="min-w-0 flex-1">{children}</section></div>;
}
