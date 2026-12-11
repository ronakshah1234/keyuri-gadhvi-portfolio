import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { portfolioData } from "@/data/portfolio";
import { HireModalProvider } from "@/components/HireModalProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf9f6" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(portfolioData.seo.siteUrl),
  title: {
    default: portfolioData.seo.title,
    template: `%s | ${portfolioData.profile.name}`,
  },
  description: portfolioData.seo.description,
  keywords: portfolioData.seo.keywords,
  authors: [{ name: portfolioData.profile.name }],
  creator: portfolioData.profile.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: portfolioData.seo.siteUrl,
    siteName: `${portfolioData.profile.name} Portfolio`,
    title: portfolioData.seo.title,
    description: portfolioData.seo.description,
  },
  twitter: {
    card: "summary_large_image",
    title: portfolioData.seo.title,
    description: portfolioData.seo.description,
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('kg-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (!stored && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const enableAnalytics =
    process.env.NEXT_PUBLIC_ENABLE_VERCEL_ANALYTICS !== "false";

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: portfolioData.profile.name,
    jobTitle: portfolioData.profile.role,
    description: portfolioData.profile.positioning,
    email: `mailto:${portfolioData.profile.email}`,
    telephone: portfolioData.profile.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ahmedabad",
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },
    url: portfolioData.seo.siteUrl,
    sameAs: [
      portfolioData.profile.socialLinks.linkedin,
      portfolioData.profile.socialLinks.instagram,
      portfolioData.profile.socialLinks.behance,
    ],
    knowsAbout: [
      "Social Media Strategy",
      "Content Strategy",
      "Community Management",
      "Paid Social",
      "Analytics and Reporting",
      "Canva",
      "Adobe Illustrator",
      "Campaign Planning",
      "Brand Positioning",
      "Community Management",
    ],
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-screen antialiased selection:bg-[var(--accent)] selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <HireModalProvider>
          {children}
        </HireModalProvider>
        {enableAnalytics ? <Analytics /> : null}
      </body>
    </html>
  );
}
