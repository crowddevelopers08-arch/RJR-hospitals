import type { Metadata, Viewport } from "next";
import { Noto_Sans_Tamil, Poppins, Rubik } from "next/font/google";
import Script from "next/script";
import "leaflet/dist/leaflet.css";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";

/* Same pairing as rjrherbalhospitals.com: Poppins for headings, Rubik for body text.
   Neither has Tamil glyphs, so Noto Sans Tamil fills in for Tamil text. */
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-poppins" });
const rubik = Rubik({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: "--font-rubik" });
const tamil = Noto_Sans_Tamil({ subsets: ["tamil"], weight: ["400", "500", "600", "700"], variable: "--font-tamil" });

export const metadata: Metadata = {
  title: "RJR Herbal Hospitals",
  description:
    "Ayurveda is also science. Book a consultation with qualified Ayurveda and Siddha doctors at RJR Herbal Hospitals, five generations and 150+ years of practice, 37 branches in Tamil Nadu.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#12301F",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${rubik.variable} ${tamil.variable}`}>
      <head>
        {/* Google Tag Manager */}
        <Script id="gtm-script" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id=GTM-KMPLTQ9V'+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-KMPLTQ9V');`}
        </Script>
        {/* gtag dataLayer setup */}
        <Script id="gtag-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());`}
        </Script>
      </head>
      <body>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-KMPLTQ9V"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* site chrome (header, footer, sticky bar, booking pop-up) lives in app/(site)/layout.tsx */}
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}


// tet