"use client";
export function RemotePageError({ title, description, reset }: { title: string; description: string; reset: () => void }) {
  return <main className="status-page"><h1>{title}</h1><p>{description}</p><button onClick={reset}>Retry</button></main>;
}
