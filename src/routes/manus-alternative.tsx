import { createFileRoute } from "@tanstack/react-router";
import { landingHead, type Faq } from "@/lib/seo";
import { SiteSection } from "@/components/allora-site/site-page";
import { LandingPage } from "@/components/allora-site/landing-page";

const PATH = "/manus-alternative/";
const FAQ: Faq = [
  {
    q: "Is ALLORA a free Manus alternative?",
    a: "ALLORA is a general-purpose AI agent that is free to use, with no paid plans or credits. You connect your own AI model provider and pay that provider directly, so it can be a free alternative to Manus for people who prefer that model.",
  },
  {
    q: "How is ALLORA different from Manus?",
    a: "Both are AI agents that carry out multi-step tasks on a computer of their own. Manus is a hosted service with a credit-based plan system. ALLORA is free to use, lets you choose your own AI model provider, can be self-hosted, and has an Android app and a web app.",
  },
  {
    q: "Is ALLORA affiliated with Manus?",
    a: "No. ALLORA is an independent project and is not affiliated with, endorsed by or connected to Manus or its makers. Manus is a trademark of its owner.",
  },
  {
    q: "Which one should I choose?",
    a: "If you want a polished hosted service and are happy with a credit-based plan, Manus is a strong option. If you want an agent that is free to use, lets you pick the AI model and can run on your own server, try ALLORA.",
  },
];

export const Route = createFileRoute("/manus-alternative")({
  head: () =>
    landingHead(
      "Free Manus Alternative – ALLORA AI Agent, Free to Use",
      "Looking for a Manus alternative? ALLORA is a free-to-use AI agent with its own computer, your choice of AI model, self-hosting and an Android app. A fair comparison.",
      PATH,
      FAQ,
    ),
  component: ManusAlternative,
});

function ManusAlternative() {
  return (
    <LandingPage
      path={PATH}
      eyebrow="MANUS ALTERNATIVE"
      title={<>A free-to-use <em>Manus alternative.</em></>}
      intro="Manus made general-purpose AI agents popular. ALLORA offers a similar kind of agent with its own computer, but free to use, with your choice of AI model and the option to run it on your own server."
      faq={FAQ}
    >
      <SiteSection title="Why people look for a Manus alternative">
        <p>
          Manus is a well-known general AI agent: you give it a goal and it plans and carries out the steps in its own
          cloud environment, producing research, websites, slides and more. It is a capable product, and for many
          people it is a good fit. People look for alternatives for practical reasons: Manus runs on a credit system,
          with a free plan that includes a daily credit allowance and paid plans that start at about $20 a month,
          according to its pricing page in December 2026. Some users want to avoid credits altogether, choose their
          own AI model, or keep their agent on infrastructure they control.
        </p>
      </SiteSection>
      <SiteSection title="What ALLORA has in common with Manus">
        <ul className="site-list">
          <li>A general-purpose agent that works on multi-step tasks from a plain-language request.</li>
          <li>Its own computer with a browser, a terminal and files, so it can act rather than only answer.</li>
          <li>Research, writing, coding and building small sites and tools.</li>
          <li>Scheduled tasks that run on their own.</li>
          <li>Mobile and web access.</li>
        </ul>
      </SiteSection>
      <SiteSection title="Where ALLORA is different">
        <ul className="site-list">
          <li>
            <b>Free to use, no credits.</b> ALLORA has no paid plans and no credit meter. You connect an AI model
            provider key or a model subscription and pay that provider directly for what you use.
          </li>
          <li>
            <b>Your choice of AI model.</b> Use an OpenRouter key, a subscription you already have, or a model server
            you run.
          </li>
          <li>
            <b>Self-hosting.</b> You can run ALLORA on your own server with Docker, so your data and your agent's
            computer stay under your control.
          </li>
          <li>
            <b>Works inside your apps.</b> Connect the agent to Telegram, Slack, WhatsApp, GitHub and Gmail.
          </li>
          <li>
            <b>Memory, skills, plugins and approvals.</b> Extend the agent and decide what it may do without asking.
          </li>
        </ul>
      </SiteSection>
      <SiteSection title="An honest comparison">
        <p>
          Manus is a mature hosted service with its own models, polished output for things like slides and websites,
          and a team behind it. ALLORA is a younger, independent project. Its strength is flexibility and cost: it is
          free to use, it works with the AI model you pick, and it can run on your own hardware. Your costs with
          ALLORA depend on the model provider you connect, so heavy use of a premium model will still cost money
          with that provider. If you are deciding, the simplest test is to give both the same real task and compare
          the results.
        </p>
        <p>
          ALLORA is not affiliated with Manus. Product details for Manus are based on its public website and can
          change, so check the Manus site for its current plans.
        </p>
      </SiteSection>
    </LandingPage>
  );
}
