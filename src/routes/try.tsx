import { InstagramLogo, LinkedinLogo } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { APK_URL, APK_UPDATED } from "@/components/allora-site/site-page";
import { ArrowLeft, ArrowDownToLine, Smartphone, ShieldCheck, Check, ArrowUpRight, Mail } from "lucide-react";

import { pageHead, androidAppJsonLd } from "@/lib/seo";

export const Route = createFileRoute("/try")({
  head: () => pageHead("Download the Android App", "Download the free ALLORA AI agent app for Android. Get the APK, install it in three steps and start working with your personal AI agent.", "/try", [{ "script:ld+json": androidAppJsonLd() }]),
  component: TryApp,
});
const APK = APK_URL;
const mascot = "/assets/brand/allora-logo-256.png";
const instagramUrl = "https://www.instagram.com/allora_agent?lqvp=Zml4Y2dlMTd1djQz";

function TryApp() {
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
  return <main className="try-page"><header className="v2-nav try-nav"><a className="v2-brand" href="/" aria-label="ALLORA home"><img src={mascot} alt="ALLORA AI agent mascot"/><span>ALLORA</span></a><a className="try-back" href="/"><ArrowLeft size={16}/> Back to home</a></header><section className="try-hero"><div className="try-copy"><span className="v2-eyebrow"><i/> ALLORA FOR ANDROID</span><h1>Your agent.<br/><em>One tap away.</em></h1><p>Meet ALLORA on your Android device. Download the current app build and start exploring your personal AI agent experience.</p><a className="try-download" href={APK} download><ArrowDownToLine size={19}/> Download ALLORA APK <ArrowUpRight size={17}/></a><span className="try-note">Android app · APK download · Updated {APK_UPDATED}</span><div className="try-benefits"><span><Check size={14}/> Direct download</span><span><Check size={14}/> Android-first experience</span></div></div><div className="try-art"><div className="try-art-halo"/><div className="try-device"><div className="try-device-camera"/><div className="try-device-screen"><div className="try-screen-brand"><img src={mascot} alt="ALLORA agent avatar"/><b>Good to see you.</b><small>What would you like to work on?</small></div><div className="try-screen-prompt">Help me plan my next big idea <span>↗</span></div><div className="try-screen-shortcuts"><span>✳ Research</span><span>✧ Create</span><span>⌘ Organize</span></div></div></div><img className="try-mascot" src={mascot} alt="ALLORA AI agent mascot"/></div></section><section className="try-install"><div><span className="v2-eyebrow">GETTING STARTED</span><h2>Three steps.<br/><em>And you're in.</em></h2></div><div className="try-instructions"><article><span>01</span><b>Download the app</b><p>Tap the download button to get the Android APK file.</p></article><article><span>02</span><b>Open the file</b><p>Open the downloaded APK on your Android device and follow the installation prompts.</p></article><article><span>03</span><b>Open ALLORA</b><p>Launch the app and sign in or follow the on-screen setup.</p></article></div></section><section className="try-help"><ShieldCheck size={21}/><div><b>A quick note</b><p>Android may ask you to confirm installation because this is an APK downloaded from the web. Only continue if you trust the source. This page links to the official ALLORA Android release.</p></div></section><footer className="try-footer"><a className="v2-brand" href="/"><img src={mascot} alt="ALLORA AI agent mascot"/><span>ALLORA</span></a><span>NEED HELP? <a href="mailto:allorasupport@gmail.com">CONTACT US</a></span><div className="v2-socials"><a href={instagramUrl} target="_blank" rel="noreferrer" aria-label="ALLORA on Instagram"><InstagramLogo size={18}/></a><a href="https://www.linkedin.com/in/allora-agent-5710a3442/" target="_blank" rel="noreferrer" aria-label="ALLORA on LinkedIn"><LinkedinLogo size={18}/></a><a href="mailto:allorasupport@gmail.com" aria-label="Email"><Mail size={17}/></a></div></footer></main>;
}
