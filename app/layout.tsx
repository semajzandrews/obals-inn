import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://obals-inn.vercel.app"),
  title: "Obal's Inn · The corner that knows your name · Bloomfield, NJ",
  description:
    "Neighborhood pub on Broad Street, Bloomfield, since 1952. Thursday ribs, cold pours, pool and darts, and 335 regulars who keep coming back. Open till 2 AM.",
  openGraph: {
    title: "Obal's Inn · Bloomfield, NJ",
    description:
      "The corner that knows your name. Pub on Broad Street since 1952. Open till 2 AM.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Libre+Caslon+Text:ital,wght@0,400;0,700;1,400;1,700&family=Inter:wght@400;500;600&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=switzer@400,500,600,700&display=swap"
        />
      </head>
      <body>
        <Script id="arm-reveal" strategy="beforeInteractive">
          {`try{if(document.visibilityState!=='hidden'){document.documentElement.classList.add('reveal-armed')}setTimeout(function(){document.documentElement.classList.add('reveal-done')},2500)}catch(e){}`}
        </Script>
        {children}
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
