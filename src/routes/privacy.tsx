import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SitePage, SiteSection, SUPPORT_EMAIL } from "@/components/allora-site/site-page";

export const Route = createFileRoute("/privacy")({
  head: () => pageHead("Privacy and AI Data Sharing", "What the ALLORA AI agent shares with AI providers, when it shares it, and how you stay in control of your data.", "/privacy/"),
  component: Privacy,
});

function Privacy() {
  return (
    <SitePage
      eyebrow="PRIVACY"
      title={<>Privacy and <em>AI data sharing.</em></>}
      intro="Last updated 10 December 2026. ALLORA only works by sending some of your data to AI services. Here is what goes where, and how you stay in control."
    >
      <SiteSection title="Where your data lives">
        <p>
          Your chats, files, memory and settings are stored on the ALLORA server your app connects to, which you or
          your administrator run. The ALLORA project does not operate a central cloud that receives your data.
        </p>
      </SiteSection>
      <SiteSection title="What is shared with AI providers">
        <ul className="site-list">
          <li>
            <b>Models</b>: to answer you, a bot sends the conversation, relevant files, tool results and instructions
            to the model provider chosen for that bot (for example OpenRouter, OpenAI, Anthropic, or a model you host).
          </li>
          <li>
            <b>Voice</b>: when you use calls or spoken replies, audio and transcripts are sent to the configured
            speech providers.
          </li>
          <li>
            <b>Memory</b>: to remember useful facts, a bot sends parts of your conversations to a model that writes and
            recalls memories.
          </li>
          <li>
            <b>Integrations</b>: when a bot uses a connected app or MCP server, it sends that service what the task
            needs. Your sign-in credentials are encrypted on your server and are not sent to the model.
          </li>
        </ul>
      </SiteSection>
      <SiteSection title="Your choices">
        <p>
          Before AI features run, the app asks you to review AI data sharing in <b>Account settings</b>, listing
          each recipient and what it receives. You can allow or withdraw each one there at any time. Each provider
          handles data under its own privacy policy, linked from that screen when available. To keep everything on
          your own hardware, use a model you run yourself.
        </p>
      </SiteSection>
      <SiteSection title="This website">
        <p>
          This site is a static website. It has no accounts and does not ask for personal information. The plugin
          form only opens your own email app; nothing is sent until you send that email.
        </p>
      </SiteSection>
      <SiteSection title="Deleting your data">
        <p>
          You can export or delete your account from <b>Account settings</b> in the app. For anything else, contact
          your server administrator or email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
        </p>
      </SiteSection>
    </SitePage>
  );
}
