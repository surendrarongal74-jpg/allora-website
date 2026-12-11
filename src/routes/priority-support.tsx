import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { Mail } from "lucide-react";
import { SitePage, SiteSection, SUPPORT_EMAIL } from "@/components/allora-site/site-page";

export const Route = createFileRoute("/priority-support")({
  head: () => pageHead("Priority Support", "Get priority help running your self-hosted ALLORA AI agent server, directly from the ALLORA team.", "/priority-support/"),
  component: PrioritySupport,
});

function PrioritySupport() {
  const subject = encodeURIComponent("Priority support request");
  return (
    <SitePage
      eyebrow="SELF-HOSTED SUPPORT"
      title={<>Priority <em>support.</em></>}
      intro="Running ALLORA on your own server? Get direct help from the team by email."
    >
      <SiteSection title="How it works">
        <p>
          Priority support covers installing, upgrading and troubleshooting a self-hosted ALLORA server. Online
          payments aren't set up yet, so start by emailing us; we'll confirm the arrangement before any work or
          payment.
        </p>
        <a className="try-download" href={`mailto:${SUPPORT_EMAIL}?subject=${subject}`}>
          <Mail size={17} /> Email {SUPPORT_EMAIL}
        </a>
      </SiteSection>
      <SiteSection title="What to include">
        <ul className="site-list">
          <li>Your ALLORA version and how you installed it (published Docker images, source, or other).</li>
          <li>What you were doing, what you expected and what happened, plus any error code.</li>
          <li>A diagnostics report with secrets removed. Never send passwords, API keys or your full <code>.env</code> file.</li>
        </ul>
      </SiteSection>
      <SiteSection title="Before you write">
        <p>
          Many errors have a fix in <a href="/docs/troubleshooting/">Troubleshooting</a>, and setup is covered in{" "}
          <a href="/docs/self-host/">Self-hosting</a>.
        </p>
      </SiteSection>
    </SitePage>
  );
}
