import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SitePage, SiteSection, SOURCE_URL, SUPPORT_EMAIL } from "@/components/allora-site/site-page";

export const Route = createFileRoute("/terms")({
  head: () => pageHead("Terms of Use", "Terms for using the ALLORA AI agent app and the allora.2bd.net website.", "/terms/"),
  component: Terms,
});

function Terms() {
  return (
    <SitePage eyebrow="TERMS" title={<>Terms of <em>use.</em></>} intro="Last updated 10 December 2026. Plain-language terms for the ALLORA app and this website.">
      <SiteSection title="1. What ALLORA is">
        <p>
          ALLORA is a free, open-source personal AI agent app, built on the open-source Rakazo project and released
          under the <a href="https://www.apache.org/licenses/LICENSE-2.0" target="_blank" rel="noreferrer">Apache License 2.0</a>.
          The source code is at <a href={SOURCE_URL} target="_blank" rel="noreferrer">GitHub</a>. Your use of the
          code is governed by that license.
        </p>
      </SiteSection>
      <SiteSection title="2. Your server, your accounts">
        <p>
          The app connects to an ALLORA server: one you run yourself or one someone runs for you. Whoever runs a
          server is responsible for it, its data, its security and who can sign up. The ALLORA project does not run a
          paid hosted service and does not sell plans or credits.
        </p>
      </SiteSection>
      <SiteSection title="3. AI and third-party services">
        <p>
          Bots use AI model providers, voice providers and integrations that you or your server administrator
          choose. Those services have their own terms, pricing and privacy policies, and you are responsible for
          following them and for any costs on your own keys and subscriptions. See{" "}
          <a href="/privacy/">Privacy and AI data sharing</a>.
        </p>
      </SiteSection>
      <SiteSection title="4. Acceptable use">
        <p>
          Don't use ALLORA to break the law, harm others, send spam, access systems or accounts you aren't allowed
          to, or infringe anyone's rights. AI output can be wrong: review what a bot does, especially before it
          spends money, sends messages or changes data, and use Approvals to control what it may do alone.
        </p>
      </SiteSection>
      <SiteSection title="5. No warranty">
        <p>
          ALLORA is provided “as is”, without warranties of any kind. To the extent the law allows, the
          contributors are not liable for any loss or damage arising from its use, as set out in the Apache License
          2.0.
        </p>
      </SiteSection>
      <SiteSection title="6. Changes and contact">
        <p>
          We may update these terms; the date above shows the latest version. Questions:{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
        </p>
      </SiteSection>
    </SitePage>
  );
}
