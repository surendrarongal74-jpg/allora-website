import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { ArrowUpRight } from "lucide-react";
import { SitePage } from "@/components/allora-site/site-page";

export const Route = createFileRoute("/more")({
  head: () => pageHead("Resources", "Guides, policies and help for ALLORA, the free-to-use AI agent: self-hosting, troubleshooting, privacy, terms and support.", "/more/"),
  component: More,
});

const links = [
  { href: "/free-ai-agent/", title: "Free AI agent", text: "What a free AI agent app can do, and how ALLORA stays free to use." },
  { href: "/ai-agent-for-android/", title: "AI agent for Android", text: "A personal AI agent app for your Android phone." },
  { href: "/manus-alternative/", title: "Manus alternative", text: "A fair look at ALLORA as a free-to-use alternative to Manus." },
  { href: "/ai-website-builder/", title: "AI website builder", text: "An AI agent that builds and publishes real websites from a description." },
  { href: "/ai-app-builder/", title: "AI app builder", text: "Describe an app and let the ALLORA agent build it, including Android apps." },
  { href: "/testers/", title: "ALLORA Testers", text: "Virtual people that test your website, APK, product or idea, with full reviews." },
  { href: "/free-upi-payment-gateway/", title: "Free UPI payment gateway", text: "ALLORA Pay: UPI payments with 0% commission, straight to your own UPI ID." },
  { href: "/download/", title: "Download", text: "Get the ALLORA Android app and the source for other platforms." },
  { href: "/plugins/submit/", title: "Submit a plugin", text: "Send us a GitHub repository or MCP server, or claim your app's page." },
  { href: "/integrations/", title: "Integrations", text: "How to connect apps and MCP servers to ALLORA." },
  { href: "/docs/self-host/", title: "Self-hosting", text: "Run ALLORA on a server you control." },
  { href: "/docs/troubleshooting/", title: "Troubleshooting", text: "Fixes for errors the app links to." },
  { href: "/docs.md", title: "Agent docs (Markdown)", text: "The plain-text guides your ALLORA bots read." },
  { href: "/supporter/", title: "Support ALLORA", text: "Ways to support a free-to-use project." },
  { href: "/priority-support/", title: "Priority support", text: "Help with your self-hosted server, by email." },
  { href: "/privacy/", title: "Privacy and AI data sharing", text: "What is shared with AI providers, and when." },
  { href: "/terms/", title: "Terms", text: "The terms for using ALLORA and this website." },
];

function More() {
  return (
    <SitePage eyebrow="RESOURCES" title={<>More from <em>ALLORA.</em></>} intro="Guides, policies and help pages for the ALLORA app.">
      <ul className="site-link-grid">
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href}>
              <b>
                {l.title} <ArrowUpRight size={14} />
              </b>
              <span>{l.text}</span>
            </a>
          </li>
        ))}
      </ul>
    </SitePage>
  );
}
