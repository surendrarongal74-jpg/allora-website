import { createFileRoute } from "@tanstack/react-router";
import { landingHead, type Faq } from "@/lib/seo";
import { SiteSection } from "@/components/allora-site/site-page";
import { LandingPage } from "@/components/allora-site/landing-page";

const PATH = "/free-ai-agent/";
const FAQ: Faq = [
  {
    q: "Is ALLORA really a free AI agent?",
    a: "Yes. ALLORA is free to use. There are no paid plans, subscriptions or credits. You connect your own AI model provider key or model subscription, and that provider's own billing applies.",
  },
  {
    q: "What is the difference between an AI agent and an AI chatbot?",
    a: "A chatbot answers in a chat window. An AI agent takes actions. ALLORA has its own computer with a browser, a terminal and files, so it can research, write and run code, browse websites and manage files to finish a task.",
  },
  {
    q: "Is there a free AI agent app for my phone?",
    a: "Yes. ALLORA has a free Android app you can download from allora.2bd.net/try, and a web app you can use in a browser.",
  },
  {
    q: "Can I run the free AI agent on my own server?",
    a: "Yes. ALLORA can be self-hosted on a server you control. The self-hosting guide on allora.2bd.net explains the setup with Docker.",
  },
];

export const Route = createFileRoute("/free-ai-agent")({
  head: () =>
    landingHead(
      "Free AI Agent App – ALLORA, Free to Use With Its Own Computer",
      "ALLORA is a free AI agent app with its own computer. It researches, codes, browses and automates your work, with no paid plans or credits. Get it on Android or the web.",
      PATH,
      FAQ,
    ),
  component: FreeAiAgent,
});

function FreeAiAgent() {
  return (
    <LandingPage
      path={PATH}
      eyebrow="FREE AI AGENT"
      title={<>A free AI agent that <em>gets work done.</em></>}
      intro="ALLORA is a free AI agent app with its own computer. Hand it a task in plain words and it researches, writes, codes and automates the steps for you, on Android or in your browser."
      faq={FAQ}
    >
      <SiteSection title="What is a free AI agent?">
        <p>
          An AI agent is software that does more than reply to a message. You describe an outcome, such as "compare
          these three laptops and give me a table" or "check this website every morning and tell me what changed",
          and the agent plans the steps, uses tools and works until the task is done. A free AI agent gives you that
          same ability without a subscription or a credit meter that runs out halfway through a job.
        </p>
        <p>
          ALLORA is built around that idea. It is a personal AI agent that is free to use, with no paid plans, no
          credits and no locked features. You bring the AI model you want to use, through your own provider key or a
          model subscription you already pay for, and ALLORA does the rest.
        </p>
      </SiteSection>
      <SiteSection title="What the ALLORA agent can do">
        <ul className="site-list">
          <li>
            <b>Its own computer.</b> Every agent has a browser, a terminal and a file system, so it can open
            websites, run code and save its work, not just describe what you should do.
          </li>
          <li>
            <b>Research.</b> It searches the web, reads pages and pulls the findings into a clear summary or table.
          </li>
          <li>
            <b>Code and build.</b> It writes and runs scripts, fixes errors and can build small sites and tools.
          </li>
          <li>
            <b>Work where you chat.</b> Connect it to Telegram, Slack, WhatsApp, GitHub and Gmail and give it tasks
            from the apps you already use.
          </li>
          <li>
            <b>Routines.</b> Schedule work to run on its own, such as a daily briefing or a weekly report.
          </li>
          <li>
            <b>Memory, skills and plugins.</b> It remembers what matters to you, and you can extend it with skills,
            plugins and MCP servers.
          </li>
          <li>
            <b>Approvals.</b> You choose what it may do alone and what it must ask you about first.
          </li>
        </ul>
      </SiteSection>
      <SiteSection title="How ALLORA stays free to use">
        <p>
          Many AI agents charge a monthly fee or sell credits that each task uses up. ALLORA takes a different
          approach. The app is free to use, and the AI model runs on a provider you choose, such as an OpenRouter key,
          a model subscription you connect in the app, or a model server you run yourself. You pay your provider
          directly, at their price, and only for what you use. If you prefer full control, you can also self-host
          ALLORA on your own server.
        </p>
      </SiteSection>
      <SiteSection title="Who a free AI agent is for">
        <p>
          ALLORA suits students who want help with research and notes, freelancers and small business owners who
          want repetitive tasks handled, developers who want an agent that can actually run code, and anyone curious
          about what an AI agent can do without committing to a subscription. Because it runs on Android as well as
          the web, you can start a task on your phone and check the result later.
        </p>
      </SiteSection>
      <SiteSection title="How to start">
        <ol className="site-list">
          <li>Open the download page and get the ALLORA Android app, or use the web app.</li>
          <li>Sign in and connect the AI model you want to use.</li>
          <li>Describe your first task in your own words and watch the agent work through it.</li>
        </ol>
      </SiteSection>
    </LandingPage>
  );
}
