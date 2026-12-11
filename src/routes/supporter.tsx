import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { Mail } from "lucide-react";
import { SitePage, SiteSection, SUPPORT_EMAIL } from "@/components/allora-site/site-page";

export const Route = createFileRoute("/supporter")({
  head: () => pageHead("Support ALLORA", "Ways to support ALLORA, a free and open-source personal AI agent, and help keep it free for everyone.", "/supporter/"),
  component: Supporter,
});

function Supporter() {
  return (
    <SitePage
      eyebrow="SUPPORTER"
      title={<>Support <em>ALLORA.</em></>}
      intro="ALLORA is free and open source, and free to self-host. If it's useful to you, here's how you can help it grow."
    >
      <SiteSection title="Become a supporter">
        <p>
          Online payments aren't set up yet. If you'd like to support ALLORA with a monthly contribution, email us
          and we'll reply with the options available. Supporters can also email us for help with their setup.
        </p>
        <a className="try-download" href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("ALLORA supporter")}`}>
          <Mail size={17} /> Email {SUPPORT_EMAIL}
        </a>
      </SiteSection>
      <SiteSection title="Other ways to help">
        <ul className="site-list">
          <li>
            Report bugs and suggest features by email at <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
          </li>
          <li>
            Build and <a href="/plugins/submit/">submit a plugin</a>.
          </li>
          <li>Tell a friend who could use a personal AI agent.</li>
        </ul>
      </SiteSection>
    </SitePage>
  );
}
