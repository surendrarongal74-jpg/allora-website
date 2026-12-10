import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";

export const SUPPORT_EMAIL = "allorasupport@gmail.com";
export const SOURCE_URL = "https://github.com/surendrarongal74-jpg/allora-agent";
export const APK_URL = "https://github.com/surendrarongal74-jpg/allora-agent/releases/download/android/allora.apk";
/** Date the current APK build finished (shown next to the download buttons). */
export const APK_UPDATED = "Dec 10, 2026";
const mascot = "/assets/brand/allora-mascot.png";

/**
 * Head for the quiet resource pages. They are reachable only from the small "More" link in the
 * home page footer: never in the nav or the sitemap, and never indexed.
 */
export function hiddenPageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} — ALLORA` },
      { name: "description", content: description },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: `${title} — ALLORA` },
      { property: "og:description", content: description },
    ],
  };
}

export function SitePage({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <main className="try-page site-page">
      <header className="v2-nav try-nav">
        <a className="v2-brand" href="/" aria-label="ALLORA home">
          <img src={mascot} alt="" />
          <span>ALLORA</span>
        </a>
        <a className="try-back" href="/">
          <ArrowLeft size={16} /> Back to home
        </a>
      </header>
      <section className="site-hero">
        <span className="v2-eyebrow">
          <i /> {eyebrow}
        </span>
        <h1>{title}</h1>
        {intro ? <p className="site-intro">{intro}</p> : null}
      </section>
      <div className="site-body">{children}</div>
      <footer className="try-footer">
        <a className="v2-brand" href="/">
          <img src={mascot} alt="" />
          <span>ALLORA</span>
        </a>
        <span>
          NEED HELP? <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL.toUpperCase()}</a>
        </span>
        <a className="site-more-back" href="/more/">
          All resources
        </a>
      </footer>
    </main>
  );
}

export function SiteSection({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section className="site-section" id={id}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
