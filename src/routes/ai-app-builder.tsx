import { createFileRoute } from "@tanstack/react-router";
import { landingHead, type Faq } from "@/lib/seo";
import { SiteSection } from "@/components/allora-site/site-page";
import { LandingPage } from "@/components/allora-site/landing-page";

const PATH = "/ai-app-builder/";
const FAQ: Faq = [
  {
    q: "Can ALLORA build an app for me?",
    a: "Yes. Describe the app you want and the ALLORA agent writes the code on its own computer, runs it, tests it and fixes errors. It can build web apps, small tools and Android apps.",
  },
  {
    q: "Is the ALLORA AI app builder free?",
    a: "Yes. ALLORA is free to use, with no paid plans, subscriptions or credits.",
  },
  {
    q: "Do I get the source code?",
    a: "Yes. ALLORA writes real files on its own computer, so you get code you can read, change and keep.",
  },
  {
    q: "Can I build an app from my phone?",
    a: "Yes. Use the ALLORA Android app to describe the app and follow the agent's progress, then check the result later.",
  },
];

export const Route = createFileRoute("/ai-app-builder")({
  head: () =>
    landingHead(
      "AI App Builder – Build Apps With the ALLORA AI Agent, Free",
      "ALLORA is a free AI app builder agent. Describe an app and it writes, runs and fixes the code on its own computer, from web apps and tools to Android apps.",
      PATH,
      FAQ,
      "AI app builder",
    ),
  component: Page,
});

function Page() {
  return (
    <LandingPage
      path={PATH}
      eyebrow="AI APP BUILDER"
      title={<>From an idea <em>to a working app.</em></>}
      intro="ALLORA is a free AI app builder. Describe what your app should do, and the agent writes the code, runs it on its own computer and fixes what breaks."
      faq={FAQ}
    >
      <SiteSection title="An agent that builds, not just suggests">
        <p>
          Chatbots can show you code. ALLORA runs it. Each agent has its own computer with a terminal, a browser and
          files, so it can set up a project, install what it needs, run the app, read the errors and fix them until
          the app works.
        </p>
      </SiteSection>
      <SiteSection title="What you can build">
        <ul className="site-list">
          <li><b>Web apps.</b> Dashboards, booking pages, calculators and internal tools.</li>
          <li><b>Android apps.</b> Simple mobile apps for an idea, a business or a class project.</li>
          <li><b>Scripts and automations.</b> Tools that clean data, fetch reports or connect your apps.</li>
          <li><b>Apps that take payments.</b> Add ALLORA Pay for UPI payments with 0% commission.</li>
        </ul>
      </SiteSection>
      <SiteSection title="How it works">
        <ol className="site-list">
          <li>Describe the app: who uses it and what it should do.</li>
          <li>ALLORA plans the build, writes the code and tests it on its own computer.</li>
          <li>Ask for changes in plain words, and keep the finished code.</li>
        </ol>
      </SiteSection>
    </LandingPage>
  );
}
