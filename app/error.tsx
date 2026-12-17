"use client";
import { useEffect } from "react";
import { RefreshCw } from "lucide-react";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error("Hotel Sita Ram application error", error); }, []);
  return <main className="flex min-h-screen items-center justify-center bg-[var(--ivory)] px-6 text-center"><div className="max-w-lg"><p className="eyebrow">Something went wrong</p><h1 className="serif mt-5 text-5xl text-[var(--forest)]">Let’s try that again.</h1><p className="mt-5 leading-7 text-[var(--muted)]">The property system could not complete this request. Your reservation data has not been changed by this screen.</p><button onClick={() => reset()} className="btn btn-primary mt-8"><RefreshCw size={15}/> Try again</button></div></main>;
}
