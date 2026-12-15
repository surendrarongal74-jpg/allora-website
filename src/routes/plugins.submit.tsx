import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { SitePage, SiteSection, SUPPORT_EMAIL } from "@/components/allora-site/site-page";

export const Route = createFileRoute("/plugins/submit")({
  head: () => pageHead("Submit a Plugin", "Submit a plugin or MCP server to ALLORA, the free-to-use AI agent, or claim your app's ALLORA integration page.", "/plugins/submit/"),
  component: SubmitPlugin,
});

function SubmitPlugin() {
  const [repo, setRepo] = useState("");
  const [claim, setClaim] = useState(false);
  const [email, setEmail] = useState("");
  const [opened, setOpened] = useState(false);

  function submit(event: FormEvent) {
    event.preventDefault();
    const lines = [
      "Hi ALLORA team,",
      "",
      "I'd like to submit a plugin for review.",
      "",
      `GitHub repository or MCP server URL: ${repo.trim()}`,
      `Claim my app's ALLORA page: ${claim ? "Yes" : "No"}`,
      `Contact email: ${email.trim() || "(this email's sender)"}`,
      "",
      "Notes for the reviewer:",
      "",
    ];
    const href = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("Plugin submission")}&body=${encodeURIComponent(lines.join("\n"))}`;
    window.location.href = href;
    setOpened(true);
  }

  return (
    <SitePage
      eyebrow="PLUGINS"
      title={<>Submit a plugin <em>or claim a page.</em></>}
      intro="Share a GitHub repository or a remote MCP server and we'll review it for ALLORA. Submitting opens an email to our team with your details filled in."
    >
      <form className="site-form" onSubmit={submit}>
        <label>
          <span>GitHub repository or MCP server URL</span>
          <input
            type="text"
            required
            inputMode="url"
            placeholder="https://github.com/you/your-plugin"
            value={repo}
            onChange={(e) => setRepo(e.target.value)}
          />
        </label>
        <label className="site-check">
          <input type="checkbox" checked={claim} onChange={(e) => setClaim(e.target.checked)} />
          <span>Claim my app's ALLORA page</span>
        </label>
        <label>
          <span>
            Your email <small>(optional)</small>
          </span>
          <input type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <button type="submit" className="try-download site-submit">
          <Send size={17} /> Submit plugin
        </button>
        {opened ? (
          <p className="site-note" role="status">
            Your email app should open with the submission ready to send. If it didn't, email{" "}
            <a href={`mailto:${SUPPORT_EMAIL}?subject=Plugin%20submission`}>{SUPPORT_EMAIL}</a> with the URL above.
          </p>
        ) : null}
      </form>

      <SiteSection title="Plugin requirements">
        <ul className="site-list">
          <li>A public GitHub repository or folder, or a reachable HTTPS MCP server URL.</li>
          <li>A <code>plugin.json</code> manifest with a clear name and description.</li>
          <li>At least one skill (<code>skills/&lt;name&gt;/SKILL.md</code>) or one MCP server (<code>mcp.json</code>).</li>
          <li>No secrets in the repository. Users add their own keys when they connect.</li>
          <li>Remote endpoints must use HTTPS and must not point at private or local network addresses.</li>
          <li>To claim an app's page, write from an email address at that app's domain.</li>
        </ul>
        <p>
          Every submission is reviewed by hand and we reply by email. An approval covers the commit we reviewed; later
          changes need a new submission. See the <a href="/docs/build-a-plugin.md">plugin guide</a> for the manifest
          format.
        </p>
      </SiteSection>
    </SitePage>
  );
}
