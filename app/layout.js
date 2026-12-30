import "./globals.css";
import "./scrollBar.css";
import "./variables.css";

import { Noto_Sans_TC } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { SITE_OPEN_GRAPH, SITE_TITLE } from "@/lib/siteMetadata";

const notoSansTC = Noto_Sans_TC({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  fallback: ["PingFang TC", "Microsoft JhengHei", "sans-serif"],
});

export const metadata = {
  metadataBase: new URL("https://hex2024.worksbyaaron.com"),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_TITLE}`,
  },
  description: "個人品牌網站，展示作品集、服務項目與部落格文章。",
  openGraph: SITE_OPEN_GRAPH,
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-Hant" className={notoSansTC.className}>
      <body>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
