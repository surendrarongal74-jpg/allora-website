import { createFileRoute } from "@tanstack/react-router";
import { landingHead, type Faq } from "@/lib/seo";
import { SiteSection } from "@/components/allora-site/site-page";
import { LandingPage } from "@/components/allora-site/landing-page";

const PATH = "/ai-website-builder/";
const FAQ: Faq = [
  {
    q: "Can ALLORA build a website from a description?",
    a: "Yes. Describe the site you want in plain words, such as a page for your coffee shop or a portfolio, and the ALLORA agent plans the design, writes the code on its own computer, previews it and fixes what it finds before handing it back.",
  },
  {
    q: "Is the ALLORA AI website builder free?",
    a: "Yes. ALLORA is free to use, with no paid plans, subscriptions or credits.",
  },
  {
    q: "Do I need to know how to code?",
    a: "No. You describe what you want and ask for changes in your own words. If you do code, you get real, editable files rather than a locked template.",
  },
  {
    q: "Can the websites ALLORA builds take payments?",
    a: "Yes. ALLORA Pay, a free-to-use UPI payment gateway with 0% commission, can be built into the sites and apps ALLORA makes.",
  },
];

export const Route = createFileRoute("/ai-website-builder")({
  head: () =>
    landingHead(
      "AI Website Builder – ALLORA Builds Your Website Free",
      "ALLORA is a free AI website builder agent. Describe your site in plain words and it designs, codes, previews and fixes a real website for you, on Android or the web.",
      PATH,
      FAQ,
      "AI website builder",
    ),
  component: Page,
});

function Page() {
  return (
    <LandingPage
      path={PATH}
      eyebrow="AI WEBSITE BUILDER"
      title={<>Describe it. <em>ALLORA builds it.</em></>}
      intro="ALLORA is a free AI website builder with its own computer. Tell it what your site is for, and it designs, codes, previews and checks a real website for you."
      faq={FAQ}
    >
      <SiteSection title="An AI website builder that does the work">
        <p>
          Most website builders hand you a template and a drag-and-drop editor, and the work is still yours. ALLORA
          is an AI agent, so you hand it the job instead. Say what the site is for, who it is for and how it should
          feel, and the agent writes a short design brief, builds the pages, runs a preview and checks the result
          before it shows you.
        </p>
        <p>
          Because every ALLORA agent has its own computer with a browser, a terminal and files, it works like a
          developer would: it writes real code, runs it, looks at the page and fixes what is wrong.
        </p>
      </SiteSection>
      <SiteSection title="What you can build">
        <ul className="site-list">
          <li><b>Business websites.</b> A page for a shop, café, studio or service, with your story, offers and contact details.</li>
          <li><b>Portfolios and personal sites.</b> Show your work, your résumé or your projects.</li>
          <li><b>Landing pages.</b> A focused page for a product launch, an event or a campaign.</li>
          <li><b>Sites that take payments.</b> Add ALLORA Pay to accept UPI payments with 0% commission.</li>
        </ul>
      </SiteSection>
      <SiteSection title="How it works">
        <ol className="site-list">
          <li>Open ALLORA on Android or the web and describe the website you want.</li>
          <li>The agent sets a design direction, then builds and previews the site on its own computer.</li>
          <li>Ask for changes in your own words until it is right, then take the finished files.</li>
        </ol>
      </SiteSection>
    </LandingPage>
  );
}
