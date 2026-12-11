import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import { APK_URL, APK_UPDATED, SitePage, SiteSection, SOURCE_URL } from "@/components/allora-site/site-page";

export const Route = createFileRoute("/download")({
  head: () => pageHead("Download", "Download the free ALLORA AI agent app. Get the Android APK, or build the desktop and iOS apps from the open-source code.", "/download/"),
  component: Download,
});

function Download() {
  return (
    <SitePage eyebrow="DOWNLOAD" title={<>Get <em>ALLORA.</em></>} intro="Install the app and connect it to your ALLORA server.">
      <SiteSection title="Android">
        <p>Download the latest Android build (APK) directly. Android may ask you to confirm installing an app from the web.</p>
        <a className="try-download" href={APK_URL} download>
          <ArrowDownToLine size={19} /> Download ALLORA APK <ArrowUpRight size={17} />
        </a>
        <span className="try-note">Updated {APK_UPDATED}</span>
        <p className="site-note">
          Step-by-step install guide: <a href="/try">ALLORA for Android</a>.
        </p>
      </SiteSection>
      <SiteSection title="iPhone, Mac, Windows and Linux">
        <p>
          There are no published ALLORA builds for these platforms yet. The web app works in any browser once you
          run a server, and the desktop and iOS apps can be built from the{" "}
          <a href={SOURCE_URL} target="_blank" rel="noreferrer">source code</a>.
        </p>
      </SiteSection>
      <SiteSection title="Need a server?">
        <p>
          The app connects to an ALLORA server. Run your own with the <a href="/docs/self-host/">self-hosting guide</a>.
        </p>
      </SiteSection>
    </SitePage>
  );
}
