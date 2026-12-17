import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Hotel SITARAM | Near Khatu Shyam Ji", description: "A comfortable stay near Khatu Shyam Ji, Santoshipura, Rajasthan." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
