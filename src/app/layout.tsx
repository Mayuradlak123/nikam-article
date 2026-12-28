import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import { PwaProvider } from "@/components/pwa-provider";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: {
    default: "Nikam Articles — Chartered Accountancy Journal & Insights",
    template: "%s | Nikam Articles",
  },
  description:
    "Authoritative Chartered Accountancy articles on Direct Tax, GST reconciliation, Statutory Audit, CARO 2020, Companies Act compliance, and Ind AS Financial Reporting.",
  applicationName: "Nikam Articles",
  keywords: [
    "Chartered Accountant articles",
    "Indian taxation",
    "GST compliance",
    "GSTR-2B reconciliation",
    "CARO 2020",
    "Ind AS",
    "Income Tax Act",
    "CA journal",
  ],
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Nikam Articles",
  },
  icons: {
    icon: [
      { url: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/icons/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0f4c45" },
    { media: "(prefers-color-scheme: dark)", color: "#101413" },
  ],
  width: "device-width",
  initialScale: 1,
};

const themeScript = `
(function() {
  try {
    var stored = localStorage.getItem('nikam-theme');
    if (stored === 'dark' || (!stored && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${newsreader.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen bg-canvas text-ink antialiased selection:bg-accent-soft selection:text-accent">
        <PwaProvider>{children}</PwaProvider>
      </body>
    </html>
  );
}
