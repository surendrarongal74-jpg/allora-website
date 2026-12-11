import { createFileRoute } from "@tanstack/react-router";
import { landingHead, type Faq } from "@/lib/seo";
import { SiteSection } from "@/components/allora-site/site-page";
import { LandingPage } from "@/components/allora-site/landing-page";

const PATH = "/ai-agent-for-android/";
const FAQ: Faq = [
  {
    q: "Is there an AI agent app for Android?",
    a: "Yes. ALLORA is an AI agent app for Android. You can download the APK from allora.2bd.net/try and install it on your phone or tablet. It is free to use.",
  },
  {
    q: "Is ALLORA on the Google Play Store?",
    a: "The ALLORA Android app is currently distributed as an APK file from the official download page at allora.2bd.net/try. Android may ask you to allow installing an app from the web.",
  },
  {
    q: "Does the AI agent run on my phone's battery and storage?",
    a: "No. The heavy work happens on the agent's own computer on the server, so your phone is the remote control. You can start a task and close the app while the agent keeps working.",
  },
  {
    q: "Can I use the same agent on Android and on the web?",
    a: "Yes. ALLORA has both an Android app and a web app, and they connect to the same agent, so your tasks, memory and files follow you.",
  },
];

export const Route = createFileRoute("/ai-agent-for-android")({
  head: () =>
    landingHead(
      "AI Agent for Android – ALLORA AI Agent App, Free to Use",
      "ALLORA is a free-to-use AI agent app for Android. It has its own computer to research, code, browse and automate tasks while your phone stays free. Download the APK.",
      PATH,
      FAQ,
    ),
  component: AiAgentForAndroid,
});

function AiAgentForAndroid() {
  return (
    <LandingPage
      path={PATH}
      eyebrow="AI AGENT FOR ANDROID"
      title={<>An AI agent app for <em>your Android phone.</em></>}
      intro="ALLORA puts a personal AI agent in your pocket. Give it a task from your Android phone and it works on its own computer to research, write, code and automate, then reports back."
      faq={FAQ}
    >
      <SiteSection title="Why an AI agent belongs on your phone">
        <p>
          Most of the moments when you think "someone should handle this" happen away from a desk: on a commute,
          between meetings, or late at night. An AI agent app for Android lets you hand off that task the moment you
          think of it. Instead of typing questions into a chatbot and copying answers around, you describe the
          result you want and the agent does the work.
        </p>
        <p>
          ALLORA is designed Android-first. The app gives you a simple chat-style screen for starting tasks, following
          progress and reviewing results, while the agent itself runs on its own computer in the cloud or on a server
          you control. That means long tasks do not drain your battery, fill your storage or stop when you lock the
          screen.
        </p>
      </SiteSection>
      <SiteSection title="What you can do with the ALLORA Android app">
        <ul className="site-list">
          <li>
            <b>Research on the go.</b> Ask for a comparison, a summary of a topic or a list of options, and get a
            clear answer with the sources it used.
          </li>
          <li>
            <b>Real actions, not just answers.</b> The agent has a browser, a terminal and files, so it can visit
            websites, run code and produce documents.
          </li>
          <li>
            <b>Routines.</b> Set tasks to run on a schedule, like a morning news digest or a weekly check of prices.
          </li>
          <li>
            <b>Connected apps.</b> Link Telegram, Slack, WhatsApp, GitHub and Gmail so the agent can work with the
            tools you already use.
          </li>
          <li>
            <b>Memory.</b> It remembers your preferences and projects, so you don't repeat yourself.
          </li>
          <li>
            <b>Approvals.</b> Decide what the agent may do alone and what needs your yes first, right from your phone.
          </li>
        </ul>
      </SiteSection>
      <SiteSection title="Free to use on Android">
        <p>
          The ALLORA AI agent app is free to use, with no paid plans or credits inside the app. You connect the AI
          model you want, such as an OpenRouter key or a model subscription, and pay that provider directly for what
          you use. If you want full control over your data, ALLORA can also be self-hosted on your own server, and the
          Android app connects to it.
        </p>
      </SiteSection>
      <SiteSection title="Install the AI agent app on Android">
        <ol className="site-list">
          <li>Open allora.2bd.net/try on your Android phone and tap Download ALLORA APK.</li>
          <li>Open the downloaded file and allow the installation if Android asks.</li>
          <li>Launch ALLORA, sign in and give your agent its first task.</li>
        </ol>
        <p>
          Prefer a bigger screen? The same agent is available as a web app, so you can start on your phone and pick
          up on your laptop.
        </p>
      </SiteSection>
    </LandingPage>
  );
}
