import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { useEffect, useState } from "react";
import { SitePage, SiteSection, SUPPORT_EMAIL } from "@/components/allora-site/site-page";

export const Route = createFileRoute("/integrations")({
  head: () => pageHead("Integrations", "Connect the ALLORA AI agent to Gmail, Slack, GitHub, Notion and 1,400+ apps and MCP servers so your bots work where you do.", "/integrations/"),
  component: Integrations,
});

function displayName(slug: string) {
  return slug
    .split(/[-_]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function Integrations() {
  // Read on the client only: this page is prerendered once and serves every ?app= slug.
  const [slug, setSlug] = useState<string | null>(null);
  const [claim, setClaim] = useState<string | null>(null);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const value = params.get("app")?.trim() ?? "";
    setSlug(value.replace(/[^a-zA-Z0-9._-]/g, "").slice(0, 80));
    setClaim(params.get("claim"));
  }, []);
  const name = slug ? displayName(slug) : null;

  return (
    <SitePage
      eyebrow="INTEGRATIONS"
      title={name ? <>{name} <em>in ALLORA.</em></> : <>Connect your apps <em>to ALLORA.</em></>}
      intro={
        name
          ? `How to connect ${name} to your ALLORA bots.`
          : "Bots work in the apps you already use. Connect one from the app and approve the sign-in it sends you."
      }
    >
      {claim === "confirmed" ? (
        <p className="site-pill" role="status">
          Thanks, your email is confirmed. We'll review the claim and reply by email.
        </p>
      ) : null}
      {claim === "expired" ? (
        <p className="site-pill" role="status">
          This confirmation link has expired. Submit the claim again from <a href="/plugins/submit/">Submit a plugin</a>.
        </p>
      ) : null}
      {slug ? (
        <p className="site-pill">
          Integration ID: <code>{slug}</code>
        </p>
      ) : null}
      <SiteSection title={name ? `Install ${name}` : "Install an integration"}>
        <ol className="site-steps">
          <li>
            Open ALLORA and go to <b>Integrations</b>.
          </li>
          <li>
            Search for <b>{name ?? "the app you want"}</b> and choose <b>Connect</b>.
          </li>
          <li>Approve the sign-in or enter the API key the integration asks for. Keys stay on your ALLORA server.</li>
          <li>Choose which bots can use it. Bots ask before acting unless you allow it in Approvals.</li>
        </ol>
        <p>
          You can also just ask a bot: <i>“Connect {name ?? "Gmail"} for me.”</i> It sends you the sign-in to approve.
        </p>
      </SiteSection>
      <SiteSection title="Not listed?">
        <p>
          Use the <b>+</b> in <b>Integrations</b> to add any remote MCP server, an OpenAPI or GraphQL API, or a plugin from GitHub. Built something
          others could use? <a href="/plugins/submit/">Submit a plugin</a>. Questions:{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
        </p>
        <p>
          The full guide for bots is at <a href="/docs/integrations.md">/docs/integrations.md</a>.
        </p>
      </SiteSection>
    </SitePage>
  );
}
