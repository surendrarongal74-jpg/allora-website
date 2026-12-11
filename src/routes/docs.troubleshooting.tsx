import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SitePage, SiteSection, SOURCE_URL, SUPPORT_EMAIL } from "@/components/allora-site/site-page";

export const Route = createFileRoute("/docs/troubleshooting")({
  head: () => pageHead("Troubleshooting", "Causes and fixes for errors you may see in the ALLORA AI agent app, plus a ready-made prompt to troubleshoot with your agent.", "/docs/troubleshooting/"),
  component: Troubleshooting,
});

const prompt = `Help me troubleshoot ALLORA using this guide:
https://allora.2bd.net/docs/troubleshooting/

Error code: <code from the relevant section>
App version: <version>
Installation method: <published Docker images, source, or other>
What I was doing: <action that failed>

Read the relevant section before recommending changes. Ask for any missing details.
Explain what each change does and how to verify it. Do not request passwords, API keys,
access tokens, cookies, or an entire .env file. Do not disable authentication or URL
validation to bypass the error.`;

function Troubleshooting() {
  return (
    <SitePage
      eyebrow="DOCS"
      title={<>Trouble<em>shooting.</em></>}
      intro="When an error in ALLORA offers Troubleshoot, it links here. If you don't run the server yourself, share this page with your server administrator."
    >
      <SiteSection title="Get help from an AI assistant">
        <p>Give this page, the error code and your app version to an AI assistant. Copy this prompt and fill in the placeholders:</p>
        <pre className="site-code">{prompt}</pre>
        <p>
          Review proposed commands before running them. If this guide doesn't solve it, email{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> or open an issue on{" "}
          <a href={`${SOURCE_URL}/issues`} target="_blank" rel="noreferrer">GitHub</a> with the error code, version,
          installation method and steps to reproduce. Remove secrets and personal information first.
        </p>
      </SiteSection>
      <SiteSection id="mcp-oauth-redirect-mismatch" title="MCP OAuth redirect mismatch">
        <p>
          <b>Code:</b> <code>MCP_OAUTH_REDIRECT_MISMATCH</code>
          <br />
          <b>Message:</b> “The sign-in address does not match this server's configuration.” Older versions show “MCP
          OAuth redirect URI is not allowed”.
        </p>
        <p>
          The app uses the address in your browser to build its sign-in callback. The API only allows the callback
          configured through <code>WEB_ORIGIN</code>. This error means those differ; it happens before the external
          service's sign-in starts.
        </p>
        <ol className="site-steps">
          <li>
            Copy the origin from the browser address: scheme, hostname and port, without a path. For example{" "}
            <code>https://app.example.com</code> or <code>http://127.0.0.1:5173</code>.
          </li>
          <li>
            Check the API's effective <code>WEB_ORIGIN</code>. If it is the intended public address, open ALLORA at
            that address instead. <code>localhost</code> and <code>127.0.0.1</code> differ for this check, as do HTTP
            and HTTPS or different ports.
          </li>
          <li>
            If the configuration is wrong, set <code>WEB_ORIGIN</code> to the address people actually use. For a public
            deployment use its HTTPS origin, and align <code>BETTER_AUTH_URL</code> and <code>API_URL</code> as
            described in <a href="/docs/self-host/">Self-hosting</a>.
          </li>
          <li>
            Restart the API with the updated environment. With Docker Compose, recreate the API service using the same
            Compose files and environment file; restarting an existing container alone does not update its
            environment.
          </li>
          <li>Open the chosen address and reconnect the integration. Sign-in should now get past this error.</li>
        </ol>
        <p>
          If you registered an OAuth client yourself, its allowed redirect URI must also match{" "}
          <code>&lt;WEB_ORIGIN&gt;/mcp/oauth/callback</code>. That is a separate check by the external service.
        </p>
      </SiteSection>
    </SitePage>
  );
}
