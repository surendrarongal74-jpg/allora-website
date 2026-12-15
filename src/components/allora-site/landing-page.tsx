import type { ReactNode } from "react";
import { Download, ArrowUpRight } from "lucide-react";
import type { Faq } from "@/lib/seo";
import { SitePage, SiteSection } from "./site-page";

export const LANDING_LINKS = [
  { href: "/free-ai-agent/", title: "Free AI agent", text: "What a free AI agent app can do, and how ALLORA keeps it free to use." },
  { href: "/ai-agent-for-android/", title: "AI agent for Android", text: "A personal AI agent app for your Android phone." },
  { href: "/manus-alternative/", title: "Manus alternative", text: "A fair look at ALLORA as a free alternative to Manus." },
  { href: "/ai-website-builder/", title: "AI website builder", text: "An AI agent that builds and publishes real websites from a description." },
  { href: "/ai-app-builder/", title: "AI app builder", text: "Describe an app and let the ALLORA agent build it, including Android apps." },
  { href: "/testers/", title: "ALLORA Testers", text: "Virtual people that test your website, APK, product or idea, with full reviews." },
  { href: "/free-upi-payment-gateway/", title: "Free UPI payment gateway", text: "ALLORA Pay: UPI payments with 0% commission, straight to your own UPI ID." },
];

export function LandingPage({
  path,
  eyebrow,
  title,
  intro,
  faq,
  children,
}: {
  path: string;
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  faq: Faq;
  children: ReactNode;
}) {
  return (
    <SitePage eyebrow={eyebrow} title={title} intro={intro}>
      {children}
      <SiteSection title="Get started with ALLORA">
        <p>
          Download the Android app or try ALLORA from the <a href="/try">download page</a>. It is free to use, and
          you can read more about the agent on the <a href="/">ALLORA homepage</a>.
        </p>
        <a className="try-download" href="/try">
          <Download size={17} /> Get ALLORA free
        </a>
      </SiteSection>
      <SiteSection id="faq" title="Frequently asked questions">
        {faq.map(({ q, a }) => (
          <details className="v2-faq-item" key={q} open>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </SiteSection>
      <SiteSection title="Related pages">
        <ul className="site-link-grid">
          {[{ href: "/", title: "ALLORA home", text: "The free-to-use AI agent with its own computer." }, ...LANDING_LINKS]
            .filter((l) => l.href !== path)
            .map((l) => (
              <li key={l.href}>
                <a href={l.href}>
                  <b>
                    {l.title} <ArrowUpRight size={14} />
                  </b>
                  <span>{l.text}</span>
                </a>
              </li>
            ))}
        </ul>
      </SiteSection>
    </SitePage>
  );
}
