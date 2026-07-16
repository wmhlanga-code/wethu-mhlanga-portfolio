import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://wethu-mhlanga-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Wethu Mhlanga — Portfolio",
    template: "%s — Wethu Mhlanga",
  },
  description:
    "Personal portfolio of Wethu Mhlanga — Data Science & Economics student at Macalester College and freelance web developer.",
  keywords: [
    "Wethu Mhlanga",
    "Wethu",
    "Mhlanga",
    "Data Science",
    "Economics",
    "Macalester College",
    "Web Developer",
    "Portfolio",
  ],
  authors: [{ name: "Wethu Mhlanga", url: siteUrl }],
  creator: "Wethu Mhlanga",
  alternates: {
    canonical: siteUrl,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Wethu Mhlanga — Portfolio",
    description:
      "Personal portfolio of Wethu Mhlanga — Data Science & Economics student at Macalester College and freelance web developer.",
    siteName: "Wethu Mhlanga",
    images: [{ url: "/profile.jpeg" }],
  },
  twitter: {
    card: "summary",
    title: "Wethu Mhlanga — Portfolio",
    description:
      "Personal portfolio of Wethu Mhlanga — Data Science & Economics student at Macalester College and freelance web developer.",
    images: ["/profile.jpeg"],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Wethu Mhlanga",
  url: siteUrl,
  image: `${siteUrl}/profile.jpeg`,
  jobTitle: "Data Science & Economics Student",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Macalester College",
  },
  sameAs: [
    "https://github.com/wmhlanga-code",
    "https://linkedin.com/in/wethu-mhlanga-b47953275",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
