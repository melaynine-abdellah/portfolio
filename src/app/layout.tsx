import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "Cheikh Malaynine — Director · Motion Designer · Fullstack Developer",
  description:
    "Mel Design: films, brands and software from Nouakchott. Director, editor, motion designer and fullstack developer — more than 12 million views.",
};

// Sets the artboard scale before the first paint, so the 1920×1080 sections never jump.
const scaleScript = `(function(){var r=document.documentElement;function s(){r.style.setProperty('--s',r.clientWidth/1920)}s();addEventListener('resize',s)})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: scaleScript }} />
        <link rel="preload" href="/fonts/rockstar-extrabold.otf" as="font" type="font/otf" crossOrigin="" />
        <link rel="preload" href="/img/me.png" as="image" />
      </head>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
