import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { personal } from "@/data/personal";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://shashwat-sharrma.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Shashwat Sharrma | QA Lead | Oracle Retail Xstore | Test Automation",
    template: "%s | Shashwat Sharrma",
  },
  description:
    "Portfolio of Shashwat Sharrma — QA Lead / Test Engineering professional with 10+ years across Retail Technology, Oracle Retail Xstore POS (v21 / v23 / v25) upgrades, Selenium + Java automation, Jenkins CI/CD, UAT, and production support.",
  keywords: [
    "Shashwat Sharrma",
    "Shashwat Sharma",
    "QA Lead",
    "Test Engineering",
    "Lead Test Engineer",
    "Oracle Retail Xstore",
    "Xstore v21",
    "Xstore v23",
    "Xstore v25",
    "POS Testing",
    "Retail Technology",
    "Selenium WebDriver",
    "Java",
    "TestNG",
    "Jenkins",
    "Regression Automation",
    "UAT",
    "Production Readiness",
    "Deployment Support",
    "BOPIS",
    "BORIS",
    "CRM Integration",
    "Campaign Management",
    "Retail Business Rules",
    "GST Tax Engine",
    "Gift Registry",
    "SQL",
    "I18N",
    "L10N",
    "JIRA",
    "Agile",
    "SDLC",
    "STLC",
    "Bengaluru",
    "Valtech",
    "Logic Information Systems",
    "Qapitol",
  ],
  authors: [{ name: personal.name }],
  creator: personal.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    title:
      "Shashwat Sharrma | QA Lead | Oracle Retail Xstore",
    description:
      "Portfolio of Shashwat Sharrma — 10+ years in Oracle Retail Xstore POS QA leadership, Selenium automation, and retail deployment support.",
    siteName: `${personal.name} — Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Shashwat Sharrma | QA Lead | Oracle Retail Xstore",
    description:
      "QA Lead — Oracle Retail Xstore POS, Selenium + Java automation, retail omnichannel.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0f" },
  ],
  width: "device-width",
  initialScale: 1,
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personal.name,
  jobTitle: "QA Lead / Lead Test Engineer",
  email: `mailto:${personal.email}`,
  telephone: personal.phone,
  url: siteUrl,
  sameAs: [personal.links.linkedin],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bengaluru",
    addressCountry: "IN",
  },
  worksFor: {
    "@type": "Organization",
    name: "Valtech India Systems Pvt. Ltd.",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "St Joseph's Evening College (Autonomous)",
  },
  knowsAbout: [
    "QA Leadership",
    "Oracle Retail Xstore",
    "Xstore v21",
    "Xstore v23",
    "Xstore v25",
    "POS Testing",
    "Retail Technology",
    "Selenium WebDriver",
    "Java",
    "TestNG",
    "Jenkins",
    "Regression Automation",
    "UAT",
    "Production Readiness",
    "Deployment Support",
    "BOPIS",
    "BORIS",
    "CRM Integration",
    "Campaign Management",
    "JIRA",
    "Agile",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        <Script
          id="ld-person"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
