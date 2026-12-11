import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SitePage, SiteSection, SOURCE_URL, SUPPORT_EMAIL } from "@/components/allora-site/site-page";

export const Route = createFileRoute("/docs/self-host")({
  head: () => pageHead("Self-Hosting Guide", "Run the free, open-source ALLORA AI agent on a server you control. Step-by-step guide to self-hosting ALLORA.", "/docs/self-host/"),
  component: SelfHost,
});

const install = `mkdir -p allora && cd allora &&
curl -fsSLO https://raw.githubusercontent.com/surendrarongal74-jpg/allora-agent/main/infra/compose/install-images.sh &&
bash install-images.sh`;

function SelfHost() {
  return (
    <SitePage
      eyebrow="DOCS"
      title={<>Self-host <em>ALLORA.</em></>}
      intro="Run the API, worker, web app, database and bot computers on a machine you control. ALLORA is free to self-host."
    >
      <SiteSection title="What you need">
        <ul className="site-list">
          <li>A server with 2 vCPUs and 4 GB of RAM (about 1 GB for ALLORA, up to 2 GB per running bot computer).</li>
          <li>Docker Engine 26 or newer with the Compose plugin, curl and OpenSSL.</li>
          <li>A model: an OpenRouter key, a model subscription connected in the app, or a model server you run.</li>
          <li>For a public host, a domain and TLS in front of the web app.</li>
        </ul>
      </SiteSection>
      <SiteSection title="Quick start with Docker">
        <pre className="site-code">{install}</pre>
        <p>
          The installer downloads the Compose file, creates <code>.env</code> with random secrets, then pulls and
          starts the containers. It uses the published images of the open-source Rakazo project that ALLORA is built
          on. Open <code>http://127.0.0.1:5173</code> and create your account.
        </p>
        <p>
          For a public host, terminate TLS in front of port 5173 and set <code>BETTER_AUTH_URL</code>,{" "}
          <code>WEB_ORIGIN</code> and <code>API_URL</code> to that same HTTPS address.
        </p>
      </SiteSection>
      <SiteSection title="Connect the app">
        <p>
          In the mobile or desktop app, choose <b>Use a custom server</b> on the sign-in screen and enter your server's
          address. Get the app from <a href="/download/">Download</a>.
        </p>
      </SiteSection>
      <SiteSection title="Full guide">
        <ul className="site-list">
          <li>
            <a href="/docs/self-host.md">Self-hosting guide</a> and{" "}
            <a href="/docs/self-host-configuration.md">server configuration</a> (Markdown)
          </li>
          <li>
            Source and all deployment docs on <a href={SOURCE_URL} target="_blank" rel="noreferrer">GitHub</a>
          </li>
          <li>
            Stuck? See <a href="/docs/troubleshooting/">Troubleshooting</a>, <a href="/priority-support/">priority support</a>, or email{" "}
            <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
          </li>
        </ul>
      </SiteSection>
    </SitePage>
  );
}
