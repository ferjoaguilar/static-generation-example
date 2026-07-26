"use client";
import { RemotePageError } from "@/features/remote-pages/presentation/RemotePageError";
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <RemotePageError title="No pudimos cargar esta página" description="Please try again / Inténtalo de nuevo." reset={reset} />;
}
