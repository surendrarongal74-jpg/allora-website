import { createFileRoute } from "@tanstack/react-router";
import { SITE_URL } from "@/lib/seo";

// Every indexable page. Keep in sync with public/sitemap.xml (served by the static gh-pages build).
const PAGES = [
  "/", "/try", "/download/", "/integrations/", "/docs/self-host/", "/docs/troubleshooting/",
  "/free-ai-agent/", "/ai-agent-for-android/", "/manus-alternative/", "/ai-website-builder/", "/ai-app-builder/", "/free-upi-payment-gateway/", "/testers/",
  "/more/", "/plugins/submit/", "/supporter/", "/priority-support/", "/privacy/", "/terms/",
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const today = new Date().toISOString().split("T")[0];
        const xml = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...PAGES.map((p) => `  <url>\n    <loc>${SITE_URL}${p}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`),
          "</urlset>",
        ].join("\n");
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
