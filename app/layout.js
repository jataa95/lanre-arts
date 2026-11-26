import "@fontsource-variable/inter-tight";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "./globals.css";

import { site } from "@/data/site";
import SmoothScroll from "@/components/SmoothScroll";
import SiteNav from "@/components/SiteNav";
import Footer from "@/components/Footer";
import OjdznCredit from "../components/OjdznCredit";

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.fullName} — ${site.role}`,
    template: `%s — ${site.fullName}`,
  },
  description: site.description,
  openGraph: {
    title: `${site.fullName} — ${site.role}`,
    description: site.description,
    images: ["/media/esther-studio.jpg"],
    type: "website",
  },
};

export const viewport = {
  themeColor: "#f3f0ea",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-3 focus:py-2 focus:text-bone"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <SiteNav />
        <main id="main" className="relative z-10 bg-bone">
          {children}
        </main>
        <Footer />
        <OjdznCredit from="lanre-arts" />
      </body>
    </html>
  );
}
