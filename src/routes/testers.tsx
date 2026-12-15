import { createFileRoute } from "@tanstack/react-router";
import { landingHead, type Faq } from "@/lib/seo";
import { SiteSection } from "@/components/allora-site/site-page";
import { LandingPage } from "@/components/allora-site/landing-page";
import { ArrowUpRight } from "lucide-react";

const PATH = "/testers/";
const TRY_URL = "https://allora-testers.onrender.com";
const REPO = "https://github.com/surendrarongal74-jpg/allora-testers";
const FAQ: Faq = [
  {
    q: "What is ALLORA Testers?",
    a: "ALLORA Testers is a free, open-source tool that creates virtual people to test your website, Android app (APK), product or idea. Each tester has a different age, country, job, device, budget, tech skill and taste, and gives an honest review.",
  },
  {
    q: "What can I test with ALLORA Testers?",
    a: "Websites (by URL), Android apps (by APK file), products and ideas (by a written description). It can also run a persona-driven load test on a website you own, using the Locust engine.",
  },
  {
    q: "How many virtual testers can I use?",
    a: "As many as you like. Every tester is generated on demand, so the only limit is your AI budget. The web app defaults to a maximum of 1,000 per run, and you can raise it.",
  },
  {
    q: "Is ALLORA Testers free?",
    a: "Yes. It is free and open source, built on Locust (MIT licence). Bring any OpenAI-compatible AI provider, including OpenRouter, Groq, OpenAI or a local model with Ollama.",
  },
  {
    q: "What does each review include?",
    a: "A score out of 10, whether they would use it and pay for it, what works, what is broken, what to add or remove, what confused them, their top suggestion and a short review in their own voice. Results are summarised across all testers.",
  },
];

export const Route = createFileRoute("/testers")({
  head: () =>
    landingHead(
      "ALLORA Testers – Free AI Virtual Testers for Apps, Websites and Ideas",
      "ALLORA Testers creates any number of virtual people to test your website, APK, product or idea, each with full honest reviews. Free and open source.",
      PATH,
      FAQ,
      "AI virtual testers",
    ),
  component: Page,
});

function Page() {
  return (
    <LandingPage
      path={PATH}
      eyebrow="ALLORA TESTERS"
      title={<>Test anything <em>with virtual people.</em></>}
      intro="ALLORA Testers gives your website, Android app, product or idea to a crowd of virtual people, each with their own background and taste, and brings back full, honest reviews. Free and open source."
      faq={FAQ}
    >
      <SiteSection title="Feedback before you launch">
        <p>
          Real user feedback is slow and hard to get. ALLORA Testers lets you hear from twenty, two hundred or a
          thousand different people in minutes. A college student on a budget Android phone, a retired banker, a
          startup founder on a MacBook: each one reacts the way that person would, and tells you what to fix.
        </p>
        <a className="try-download" href={TRY_URL} target="_blank" rel="noreferrer">
          Try ALLORA Testers <ArrowUpRight size={17} />
        </a>
      </SiteSection>
      <SiteSection title="What you can test">
        <ul className="site-list">
          <li><b>Websites.</b> Paste a URL and testers review the page as it really loads.</li>
          <li><b>Android apps.</b> Upload an APK. It is inspected safely, never installed or run.</li>
          <li><b>Products and ideas.</b> Describe it in your own words and get reactions before you build.</li>
          <li><b>Load.</b> Run a persona-driven load test on a site you own, powered by Locust.</li>
        </ul>
      </SiteSection>
      <SiteSection title="Every tester is a different person">
        <p>
          Testers differ by age, country, occupation, tech skill, device, budget, design taste, personality,
          language and accessibility needs. Each review includes a score out of 10, whether they would use it and
          pay for it, what works, what is broken, what to add or remove, and a short review in their own voice.
          ALLORA Testers then sums it all up, so you see what matters most.
        </p>
      </SiteSection>
      <SiteSection title="How it works">
        <ol className="site-list">
          <li>Choose what to test and how many testers you want.</li>
          <li>Virtual people review it in parallel, each staying in character.</li>
          <li>Read every review and the combined summary, then improve your product.</li>
        </ol>
      </SiteSection>
      <SiteSection title="Free and open source">
        <p>
          Run ALLORA Testers on your own computer or server with any OpenAI-compatible AI provider, or a local
          model. Get the code on{" "}
          <a href={REPO} target="_blank" rel="noreferrer">
            GitHub
          </a>
          .
        </p>
        <a className="try-download" href={TRY_URL} target="_blank" rel="noreferrer">
          Try it now <ArrowUpRight size={17} />
        </a>
      </SiteSection>
    </LandingPage>
  );
}
