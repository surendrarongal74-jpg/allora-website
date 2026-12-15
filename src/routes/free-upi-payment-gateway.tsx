import { createFileRoute } from "@tanstack/react-router";
import { landingHead, type Faq } from "@/lib/seo";
import { SiteSection } from "@/components/allora-site/site-page";
import { LandingPage } from "@/components/allora-site/landing-page";

const PATH = "/free-upi-payment-gateway/";
const PAY_URL = "https://4100-agrfw7v2nuv36okozva35rzgwm.instabox.tech";
const FAQ: Faq = [
  {
    q: "Is ALLORA Pay really free?",
    a: "Yes. ALLORA Pay is a free-to-use UPI payment gateway with 0% commission. There is no 2% gateway fee.",
  },
  {
    q: "Where does the money go?",
    a: "Customers pay straight to your own UPI ID, so the money reaches your account directly.",
  },
  {
    q: "How are payments confirmed?",
    a: "ALLORA Pay confirms each payment in seconds and shows it on your dashboard. Developers can also use the API and webhooks.",
  },
  {
    q: "Can I use it on a website ALLORA builds?",
    a: "Yes. ALLORA Pay is built into the sites and apps the ALLORA agent makes.",
  },
];

export const Route = createFileRoute("/free-upi-payment-gateway")({
  head: () =>
    landingHead(
      "Free UPI Payment Gateway With 0% Commission – ALLORA Pay",
      "ALLORA Pay is a free UPI payment gateway with 0% commission. Customers pay straight to your UPI ID, payments confirm in seconds, with links, QR codes, an API and webhooks.",
      PATH,
      FAQ,
      "Free UPI payment gateway",
    ),
  component: Page,
});

function Page() {
  return (
    <LandingPage
      path={PATH}
      eyebrow="ALLORA PAY"
      title={<>UPI payments with <em>0% commission.</em></>}
      intro="ALLORA Pay is a free-to-use UPI payment gateway. Customers pay straight to your own UPI ID, and every payment is confirmed in seconds."
      faq={FAQ}
    >
      <SiteSection title="Keep every rupee">
        <p>
          Most payment gateways in India take about 2% of every sale. ALLORA Pay takes nothing. Payments go directly
          to your own UPI ID, and ALLORA Pay confirms them for you, so you know who paid and for what.
        </p>
        <a className="try-download" href={PAY_URL} target="_blank" rel="noreferrer">
          Use ALLORA Pay free
        </a>
      </SiteSection>
      <SiteSection title="What you get">
        <ul className="site-list">
          <li><b>Payment links and QR codes.</b> Share a link or show a QR code to get paid.</li>
          <li><b>A dashboard.</b> See every payment as it is confirmed.</li>
          <li><b>API and webhooks.</b> Connect payments to your own site, app or store.</li>
          <li><b>Built into ALLORA.</b> Sites and apps the ALLORA agent builds can take payments from day one.</li>
        </ul>
      </SiteSection>
    </LandingPage>
  );
}
