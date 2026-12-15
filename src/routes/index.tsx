import { InstagramLogo, LinkedinLogo } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Download, Sparkles, Globe2, Workflow, ShieldCheck, Mail, Check, Smartphone, Zap, Orbit } from "lucide-react";

import { HOME_DESCRIPTION, HOME_FAQ, HOME_TITLE, homeJsonLd, seoHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => seoHead(HOME_TITLE, HOME_DESCRIPTION, "/", homeJsonLd().map((data) => ({ "script:ld+json": data }))),
  component: Index,
});
const APK = "https://github.com/surendrarongal74-jpg/allora-agent/releases/download/android/allora.apk";
const AGENT = "https://5173-agrhktf6yq2pkfpdnbkzkr2m5q.instabox.tech";
const PAY = "https://4100-agrfw7v2nuv36okozva35rzgwm.instabox.tech";
const mascot = "/assets/brand/allora-logo-256.png";
const fullMascot = "/assets/brand/allora-mascot-cutout.webp";
const instagramUrl = "https://www.instagram.com/allora_agent?lqvp=Zml4Y2dlMTd1djQz";

const features = [
  { icon: Sparkles, n: "01", title: "Think with you", text: "Shape rough ideas into clear plans, useful answers and practical next steps." },
  { icon: Globe2, n: "02", title: "Research deeper", text: "Explore information, connect the dots and bring important details together." },
  { icon: Workflow, n: "03", title: "Get work moving", text: "Bring tools and workflows together to help turn a request into real progress." },
];

function Index() {
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>(
      ".v2-story, .v2-section-head, .v2-feature, .v2-workspace-copy, .v2-product-card, .v2-steps article, .v2-final, .try-copy, .try-art, .try-install, .try-instructions article, .try-help"
    );
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -35px 0px" });
    targets.forEach((target, index) => {
      target.classList.add("motion-reveal");
      target.style.setProperty("--reveal-delay", `${Math.min(index % 4, 3) * 85}ms`);
      observer.observe(target);
    });
    return () => observer.disconnect();
  }, []);
  return <main className="allora-v2">
    <header className="v2-nav"><a className="v2-brand" href="/" aria-label="ALLORA home"><img src={mascot} alt="ALLORA AI agent mascot"/><span>ALLORA</span></a><nav><a href="#story">Our story</a><a href="#capabilities">Capabilities</a><a href="#how">How it works</a><a href="#pay">ALLORA Pay</a></nav><div className="v2-nav-actions"><a className="v2-nav-download" href="/try">Download</a><a className="v2-nav-cta" href={AGENT} target="_blank" rel="noreferrer">Try the app <ArrowUpRight size={16}/></a></div></header>

    <section className="v2-hero" id="top">
      <div className="v2-hero-copy"><span className="v2-eyebrow"><i/> YOUR PERSONAL AI AGENT</span><h1>Your ideas<br/>deserve <em>an agent.</em></h1><p>Think bigger. Research deeper. Get meaningful work done — with one personal AI agent by your side.</p><div className="v2-actions"><a className="v2-button dark" href={AGENT} target="_blank" rel="noreferrer">Try ALLORA <ArrowUpRight size={17}/></a><a className="v2-button light" href="#story">Discover ALLORA <ArrowDown size={16}/></a></div><div className="v2-proof"><span><Check size={14}/> Made for everyday work</span><span><Check size={14}/> Android app available</span></div></div>
      <div className="v2-hero-art"><div className="v2-glow"/><div className="v2-orbit orbit-one"/><div className="v2-orbit orbit-two"/><div className="v2-mascot-card"><img className="v2-full-mascot" src={fullMascot} alt="ALLORA AI agent mascot, the orange ALLORA character"/><span className="mascot-spark spark-a">✳</span><span className="mascot-spark spark-b">✦</span></div><div className="v2-float-note note-one"><Sparkles size={15}/> Ideas into action</div><div className="v2-float-note note-two"><Orbit size={15}/> One personal agent</div></div>
      <div className="v2-hero-bottom"><span>01 — A NEW WAY TO WORK</span><span>SCROLL TO EXPLORE ↓</span></div>
    </section>

    <div className="v2-marquee" aria-label="Think, research, create, make progress"><div className="v2-marquee-track">{Array.from({length:2}).map((_,i)=><div className="v2-marquee-set" key={i}><span>THINK CLEARER</span><b>✳</b><span>RESEARCH DEEPER</span><b>✳</b><span>CREATE WITH PURPOSE</span><b>✳</b><span>MOVE WORK FORWARD</span><b>✳</b></div>)}</div></div>

    <section className="v2-story" id="story"><div className="v2-story-image"><img src="/assets/reference/allora-origin-card.webp" alt="ALLORA mascot working on a laptop, with the message: Your personal AI agent. A smarter tomorrow."/></div><div className="v2-story-copy"><span className="v2-eyebrow">THE ORIGIN OF ALLORA</span><h2>A smarter way<br/>to turn <em>possibility</em><br/>into progress.</h2><p>ALLORA is more than a chat window. It is a personal AI agent experience designed to bring thinking, research, tools and everyday work into one connected place.</p><a className="v2-text-link" href="/try">Meet the app <ArrowUpRight size={16}/></a></div></section>

    <section className="v2-capabilities" id="capabilities"><div className="v2-section-head"><div><span className="v2-eyebrow">WHAT YOUR AGENT CAN HELP WITH</span><h2>One agent.<br/><em>More possibilities.</em></h2></div><p>Start with what you want to accomplish. ALLORA helps you find a path from the first thought to the next useful step.</p></div><div className="v2-feature-grid">{features.map(({icon:Icon,n,title,text})=><article className="v2-feature" key={n}><div className="v2-feature-top"><span>{n}</span><Icon size={22}/></div><h3>{title}</h3><p>{text}</p><ArrowUpRight className="v2-feature-arrow" size={19}/></article>)}</div></section>

    <section className="v2-workspace"><div className="v2-workspace-copy"><span className="v2-eyebrow">YOUR SPACE. YOUR FLOW.</span><h2>One conversation.<br/><em>A world of work.</em></h2><p>Bring your requests into one place. Organize the steps, connect useful tools and stay in control as your agent helps move things forward.</p><ul><li><Check size={16}/> A simple chat-first experience</li><li><Check size={16}/> Connected tools and workflows</li><li><Check size={16}/> Human guidance and control</li></ul><a className="v2-button dark" href={AGENT} target="_blank" rel="noreferrer">Explore the app <ArrowUpRight size={17}/></a></div><div className="v2-product-card"><div className="v2-product-top"><span className="v2-mini-brand"><img src={mascot} alt="ALLORA AI agent mascot"/> ALLORA</span><span className="v2-online"><i/> YOUR WORKSPACE</span></div><div className="v2-chat-date">A NEW TASK · JUST NOW</div><div className="v2-chat-user">Help me turn this idea into a clear plan.</div><div className="v2-chat-agent"><img src={mascot} alt="ALLORA agent avatar"/><div><b>Let's make it happen.</b><p>We can break it into steps, explore the details and work through it together.</p><div className="v2-task-chips"><span><Check size={11}/> Plan</span><span><Globe2 size={11}/> Research</span><span><Zap size={11}/> Create</span></div></div></div><div className="v2-chat-input">Ask ALLORA anything... <span>↗</span></div></div></section>

    <section className="v2-how" id="how"><span className="v2-eyebrow">A SIMPLE WAY TO BEGIN</span><h2>From first thought<br/>to <em>forward motion.</em></h2><div className="v2-steps"><article><span>01</span><Smartphone size={22}/><h3>Tell ALLORA</h3><p>Describe your idea or task in your own words.</p></article><article><span>02</span><Sparkles size={22}/><h3>Shape the plan</h3><p>Explore options and decide on the next steps.</p></article><article><span>03</span><Workflow size={22}/><h3>Make progress</h3><p>Work through the task with your agent and stay in control.</p></article></div></section>

    <section className="v2-about" id="about" aria-labelledby="about-title"><div className="v2-about-copy"><span className="v2-eyebrow">FREE TO USE · ITS OWN COMPUTER</span><h2 id="about-title">The free-to-use<br/>AI agent with <em>its own computer.</em></h2><p>The ALLORA AI agent is more than a chatbot. Every agent gets its own computer with a browser, a terminal and files, so it can research the web, write and run code, manage files and automate the work you hand it. Reach it from the web app or the Android app, or connect it to Telegram, Slack, WhatsApp, GitHub and Gmail.</p><p>ALLORA is a free AI agent you can also self-host on your own server. Set routines that run on a schedule, extend it with skills and plugins, and let its memory keep track of what matters to you.</p><div className="v2-actions"><a className="v2-button dark" href="/try">Get the Android app <Download size={16}/></a></div></div><div className="v2-faq" id="faq"><span className="v2-eyebrow">FREQUENTLY ASKED QUESTIONS</span><h3 className="v2-faq-title">ALLORA AI agent FAQ</h3>{HOME_FAQ.map(({q,a})=><details className="v2-faq-item" key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>

    <section className="v2-pay" id="pay"><div className="v2-pay-copy"><span className="v2-eyebrow">ALLORA PAY</span><h2>Payments with<br/><em>0% commission.</em></h2><p>ALLORA Pay is our free-to-use UPI payment gateway. Customers pay straight to your own UPI ID, and every payment is confirmed in seconds. No 2% gateway fee, ever.</p><ul><li><Check size={16}/> Payment links and QR codes</li><li><Check size={16}/> Dashboard, API and webhooks</li><li><Check size={16}/> Built into every site and app ALLORA makes</li></ul><a className="v2-button dark" href={PAY} target="_blank" rel="noreferrer">Use ALLORA Pay free <ArrowUpRight size={17}/></a></div><div className="v2-pay-card"><span className="v2-pay-label">COMMISSION</span><div className="v2-pay-zero">0%</div><span className="v2-pay-sub">FREE TO USE · UPI · 0% FEES</span></div></section>

    <section className="v2-final"><div className="v2-final-mascot"><img src={mascot} alt="ALLORA AI agent mascot"/></div><span className="v2-eyebrow">YOUR NEXT IDEA STARTS HERE</span><h2>Ready to meet<br/><em>your agent?</em></h2><p>Try ALLORA in your browser, or get the Android app.</p><a className="v2-button dark" href={AGENT} target="_blank" rel="noreferrer">Try the ALLORA app <ArrowUpRight size={17}/></a><a className="v2-button light" href="/try">Download app <Download size={16}/></a></section>

    <footer className="v2-footer"><div className="v2-footer-top"><a className="v2-brand" href="/" aria-label="ALLORA home"><img src={mascot} alt="ALLORA AI agent mascot"/><span>ALLORA</span></a><span className="v2-footer-tag">PERSONAL AI. MORE POSSIBILITIES.</span><a href="mailto:allorasupport@gmail.com">allorasupport@gmail.com <ArrowUpRight size={14}/></a></div><div className="v2-founder"><span className="v2-founder-label">MEET YOUR PERSONAL AI AGENT</span><div className="v2-founder-name">ALLORA</div><div className="v2-founder-meta"><span>PERSONAL AI · MORE POSSIBILITIES</span><div className="v2-socials"><a href={instagramUrl} target="_blank" rel="noreferrer" aria-label="ALLORA on Instagram"><InstagramLogo size={18}/></a><a href="https://www.linkedin.com/in/allora-agent-5710a3442/" target="_blank" rel="noreferrer" aria-label="ALLORA on LinkedIn"><LinkedinLogo size={18}/></a><a href="mailto:allorasupport@gmail.com" aria-label="Email"><Mail size={17}/></a></div></div></div><div className="v2-footer-bottom"><span>© {new Date().getFullYear()} ALLORA. ALL RIGHTS RESERVED.</span><span className="v2-footer-links"><a href={PAY} target="_blank" rel="noreferrer">ALLORA PAY ↗</a><a href="/try">GET THE APP ↗</a></span></div><div className="v2-footer-more"><a href="/free-ai-agent/">Free AI agent</a><a href="/ai-agent-for-android/">AI agent for Android</a><a href="/manus-alternative/">Manus alternative</a><a href="/ai-website-builder/">AI website builder</a><a href="/ai-app-builder/">AI app builder</a><a href="/free-upi-payment-gateway/">Free UPI payment gateway</a><a href="/testers/">ALLORA Testers</a><a href="/more/">More</a></div><div className="v2-footer-badges" style={{display:"flex",justifyContent:"center",padding:"16px 0 4px"}}><a href="https://altern.ai/ai/allora" target="_blank" rel="noopener"><img src="https://data.altern.ai/alternbadge.png" alt="Featured on Altern" width="200" height="43" loading="lazy"/></a></div></footer>
  </main>;
}
