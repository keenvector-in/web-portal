import { Btn } from "../components/site/ui";
import { Seo } from "../components/Seo";

export function NotFound() {
  return (
    <>
      <Seo title="Page not found" description="This page doesn't exist." />
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-5 pt-24 text-center">
        <h1 className="font-display text-[clamp(56px,8vw,96px)] font-extrabold tracking-[-0.035em] text-kv-ink">Page not found</h1>
        <p className="mt-4 text-lg text-kv-muted">This page doesn't exist, or has moved.</p>
        <div className="mt-8"><Btn to="/">Back to home</Btn></div>
      </div>
    </>
  );
}
