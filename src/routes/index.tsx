import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowDownToLine, ArrowRight, ArrowUpRight, Check, ChevronDown, Globe2, Layers3, LockKeyhole, MessageSquareText, Monitor, Orbit, Sparkles, Workflow, Zap } from "lucide-react";
import { ScrollScrub } from "@/components/scroll-scrub/scroll-scrub";
import { scrollScrubScenes, scrollScrubTheme } from "@/scroll-scrub-scenes";
import { AGENT_APP_URL, ANDROID_APK_URL } from "@/allora-links";

export const Route = createFileRoute("/")({
  component: Index,
});

const features = [
  { icon: Sparkles, number: "01", title: "Think with you", text: "Turn rough thoughts into clear plans, useful answers and your next best step." },
  { icon: Globe2, number: "02", title: "Research deeper", text: "Explore information, connect the dots and bring the important details together." },
  { icon: Monitor, number: "03", title: "Work across the web", text: "Give your agent a browser workspace to navigate tasks and work with online tools." },
  { icon: Workflow, number: "04", title: "Make things happen", text: "Bring tools and workflows together to move from a request to a finished result." },
];

const faqs = [
  ["What is ALLORA?", "ALLORA is a personal AI agent ecosystem designed to help people think, research, create and work through tasks using connected tools and a dedicated workspace."],
  ["Is ALLORA just another AI chatbot?", "No. The goal is to move beyond conversations into agentic workflows — where an assistant can use tools, work in a browser and help complete multi-step tasks with your direction."],
  ["Can I use ALLORA for free?", "ALLORA is planned to be free initially. Availability and feature access may evolve as the product develops."],
  ["Is my workspace private?", "ALLORA is being designed around individual user workspaces and separation of user data. We will publish clear privacy and security details as the product's capabilities are finalized."],
  ["Is there a mobile app?", "Yes. Tap Download to get the Android app, or use Try it now to open ALLORA in your browser. An iOS version is planned."],
];

function Index() {
  return (
    <main className="allora-site">
      <header className="site-nav">
        <a className="brand" href="#top" aria-label="ALLORA home">
          <span className="brand-mark"><span>A</span><i /></span>
          <span>ALLORA</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#about">About</a><a href="#capabilities">Capabilities</a><a href="#how">How it works</a><a href="#faq">FAQ</a>
        </nav>
        <div className="nav-actions">
          <a className="nav-download" href={ANDROID_APK_URL} download>Download <ArrowDownToLine size={15} /></a>
          <a className="nav-cta" href={AGENT_APP_URL}>Try it now <ArrowUpRight size={15} /></a>
        </div>
      </header>

      <section id="top" className="hero-wrap">
        <ScrollScrub scenes={scrollScrubScenes} theme={scrollScrubTheme} />
        <div className="hero-bottomline"><span>PERSONAL AI, BUILT TO DO MORE</span><a href="#about">SCROLL TO EXPLORE <ArrowDown size={13} /></a><span>AN AGENT FOR YOUR EVERYDAY</span></div>
      </section>

      <section className="intro-section intro-visual-only" id="about" aria-label="Meet the ALLORA mascot">
        <div className="mascot-stage"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><img src="/assets/brand/allora-mascot.png" alt="ALLORA orange mascot" /><span className="float-note note-left">YOUR PERSONAL AGENT</span><span className="float-note note-right">READY WHEN YOU ARE</span><span className="stage-caption">A NEW WAY TO WORK WITH AI</span></div>
      </section>

      <section className="origin-card-section" aria-label="The idea behind ALLORA">
        <div className="origin-card">
          <div className="origin-art"><img src="/assets/brand/allora-mascot.png" alt="ALLORA mascot" /><span className="origin-orbit" /></div>
          <div className="origin-quote"><span className="quote-mark">“</span><span className="origin-kicker">THE NEXT CHAPTER OF AI</span><h2>From ideas<br />to <em>real action.</em></h2><p>Built in India, imagined for a world where everyone can work with intelligent agents.</p><span className="quote-mark quote-close">”</span></div>
        </div>
      </section>

      <section className="flash-tour-section" aria-label="A glimpse inside ALLORA">
        <div className="flash-tour-heading"><span className="section-label">A CLOSER LOOK</span><h2>Meet your agent.<br /><em>See what’s possible.</em></h2></div>
        <div className="tour-stage">
          <article className="tour-panel tour-panel-left"><div className="tour-window"><span>01 / THINK</span><div className="tour-orb">A</div><b>Start with an idea.</b><small>Turn a thought into a clear plan.</small></div></article>
          <article className="tour-panel tour-panel-center"><div className="tour-window"><span>02 / RESEARCH</span><div className="tour-browser"><i/><i/><i/><div className="browser-lines"><b>Research, connected.</b><small>Sources · Notes · Insights</small><div/><div/><div/></div></div><b>Explore with context.</b><small>Bring useful information together.</small></div></article>
          <article className="tour-panel tour-panel-right"><div className="tour-window"><span>03 / CREATE</span><div className="tour-create"><Sparkles size={24}/><b>Make it happen.</b><small>Ideas become useful work.</small></div><b>Move work forward.</b><small>Keep your next step in reach.</small></div></article>
        </div>
        <div className="tour-caption"><span>ONE PERSONAL AGENT</span><span>THINK · RESEARCH · CREATE · DO</span></div>
      </section>

      <section className="collaborators-section" aria-label="What ALLORA brings together">
        <span className="collab-kicker">ONE AGENT. MANY CAPABILITIES.</span>
        <div className="collab-marquee"><div className="collab-track"><span>THINK</span><i>✳</i><span>RESEARCH</span><i>✳</i><span>CREATE</span><i>✳</i><span>CONNECT</span><i>✳</i><span>AUTOMATE</span><i>✳</i><span>THINK</span><i>✳</i><span>RESEARCH</span><i>✳</i><span>CREATE</span><i>✳</i><span>CONNECT</span><i>✳</i><span>AUTOMATE</span><i>✳</i></div></div>
        <div className="collab-description"><p>ALLORA brings your digital work closer together — with one agent that can help you plan, explore and act across connected tools.</p><div className="collab-pills"><span>PERSONAL WORKSPACE</span><span>CONNECTED TOOLS</span><span>HUMAN GUIDANCE</span></div></div>
      </section>

      <section className="capabilities-section" id="capabilities">
        <div className="section-kicker"><span>02 / CAPABILITIES</span><span>ONE AGENT. MANY POSSIBILITIES.</span></div>
        <div className="cap-heading"><h2>From “what if”<br />to <em>what’s next.</em></h2><p>Bring your goals into one place. ALLORA is designed to help you explore, decide and execute with less friction.</p></div>
        <div className="feature-grid">{features.map(({icon: Icon, number, title, text}) => <article className="feature-card" key={number}><div className="feature-top"><span>{number}</span><Icon size={23} strokeWidth={1.5} /></div><h3>{title}</h3><p>{text}</p><span className="feature-arrow"><ArrowUpRight size={17} /></span></article>)}</div>
      </section>

      <section className="workspace-section">
        <div className="workspace-copy"><div className="section-kicker"><span>03 / YOUR SPACE</span><span>MADE AROUND YOU</span></div><h2>Your digital world.<br /><em>One conversation.</em></h2><p>Start with a simple request. Let ALLORA help organize the steps, bring in the right tools and keep your work together in a personal workspace.</p><ul><li><Check size={16} /> A chat-first way to work</li><li><Check size={16} /> Connected tools and workflows</li><li><Check size={16} /> A dedicated space for your work</li></ul></div>
        <div className="workspace-visual"><div className="window-top"><div className="window-dots"><i/><i/><i/></div><span>ALLORA / WORKSPACE</span><span className="window-status"><i/> READY</span></div><div className="mock-chat"><div className="mock-agent"><img src="/assets/brand/allora-mascot.png" alt="" /><div><b>ALLORA</b><small>Your personal agent</small></div><span>●</span></div><div className="chat-date">TODAY · YOUR WORKSPACE</div><div className="chat-bubble user-bubble">Help me turn this idea into a clear plan.</div><div className="chat-bubble agent-bubble"><span className="tiny-orb">A</span><div><b>Let's make it happen.</b><p>I'll break it into clear steps, research what we need and help you move forward.</p><div className="task-pills"><span><Check size={11}/> Outline</span><span><Globe2 size={11}/> Research</span><span><Workflow size={11}/> Next steps</span></div></div></div><div className="mock-input"><span>Ask ALLORA anything...</span><span className="send-icon"><ArrowUpRight size={16}/></span></div></div><div className="visual-foot"><span>YOUR SPACE, YOUR FLOW</span><span>01 — 03</span></div></div>
      </section>

      <section className="steps-section" id="how">
        <div className="section-kicker"><span>04 / THE FLOW</span><span>LESS BUSYWORK. MORE MOMENTUM.</span></div>
        <h2>It starts with <em>you.</em></h2>
        <div className="steps-grid"><article><span>01</span><MessageSquareText size={24}/><h3>Tell ALLORA</h3><p>Describe what you want to do in your own words.</p></article><article><span>02</span><Layers3 size={24}/><h3>Plan together</h3><p>Break the goal into useful steps and bring the right tools into the flow.</p></article><article><span>03</span><Zap size={24}/><h3>Move forward</h3><p>Review the work, guide the agent and keep making progress.</p></article></div>
      </section>

      <section className="privacy-section">
        <div className="privacy-icon"><LockKeyhole size={25}/></div><div><span className="section-label">BUILT AROUND YOUR WORK</span><h2>Your space should<br /><em>feel like yours.</em></h2><p>ALLORA is being designed with individual workspaces and user-level separation at its core. Privacy, control and clear permissions matter as agents become more capable.</p></div><div className="privacy-stamp"><Orbit size={24}/><span>PERSONAL<br/>BY DESIGN</span></div>
      </section>

      <section className="pricing-section" id="pricing"><div className="section-kicker"><span>05 / ACCESS</span><span>START WITH THE ESSENTIALS</span></div><div className="pricing-card"><div><span className="section-label">EARLY ACCESS</span><h2>More possibility.<br /><em>Less friction.</em></h2><p>ALLORA is planned to be free initially, so more people can explore what personal AI agents can do.</p><div className="price-note"><span>₹</span><b>0</b><small>INITIAL ACCESS</small></div></div><div className="pricing-side"><span className="included">WHAT WE'RE BUILDING</span><p><Check size={16}/> Personal AI agent experience</p><p><Check size={16}/> Research and productivity workflows</p><p><Check size={16}/> Connected tools and browser workspace</p><p><Check size={16}/> Android-first experience</p><a className="dark-cta" href={AGENT_APP_URL}>Try it now <ArrowUpRight size={16}/></a><small>Features and availability may change as ALLORA evolves.</small></div></div></section>

      <section className="faq-section" id="faq"><div className="section-kicker"><span>06 / QUESTIONS</span><span>GOOD TO KNOW</span></div><div className="faq-grid"><h2>A few things<br /><em>you might ask.</em></h2><div className="faq-list">{faqs.map(([q,a])=><details key={q}><summary>{q}<ChevronDown size={18}/></summary><p>{a}</p></details>)}</div></div></section>

      <section className="final-cta"><div className="cta-orbit"><img src="/assets/brand/allora-mascot.png" alt="ALLORA mascot" /></div><span className="section-label">YOUR NEXT IDEA STARTS HERE</span><h2>Make room for<br /><em>what’s possible.</em></h2><p>Bring your ideas. Let’s explore what an agent can help you make happen.</p><div className="cta-actions"><a className="dark-cta" href={AGENT_APP_URL}>Try it now <ArrowUpRight size={16}/></a><a className="light-cta" href={ANDROID_APK_URL} download>Download app <ArrowDownToLine size={16}/></a></div></section>

      <footer className="site-footer"><a className="brand" href="#top"><span className="brand-mark"><span>A</span><i/></span><span>ALLORA</span></a><span>PERSONAL AI. MORE POSSIBILITIES.</span><a href="mailto:allorasupport@gmail.com">allorasupport@gmail.com <ArrowUpRight size={14}/></a><small>© {new Date().getFullYear()} ALLORA. All rights reserved.</small></footer>
    </main>
  );
}
