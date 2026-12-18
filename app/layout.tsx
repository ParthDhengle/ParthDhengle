
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import { ThemeProvider } from "@/components/theme-provider";
import SmoothScroll from "@/components/smooth-scroll";

const inter = Inter({ subsets: ["latin"] });

const siteUrl = "https://parthdhengle.vercel.app";

const socialLinks = [
  "https://www.linkedin.com/in/parth-dhengle/",
  "https://github.com/ParthDhengle",
];

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Parth Dhengle | AI Engineer & Software Developer",
    template: "%s | Parth Dhengle",
  },

  description:
    "Parth Dhengle is an AI & Software Developer with 1 year of SDE internship experience, building backend systems and Generative AI applications using Python, FastAPI, LangGraph, RAG, and multi-agent architectures.",

  keywords: [
    "Parth Dhengle",
    "AI Engineer",
    "Software Developer",
    "AI Developer",
    "Python Developer",
    "Generative AI",
    "Agentic AI",
    "AI Agents",
    "Multi-Agent Systems",
    "RAG Systems",
    "LLM Applications",
    "Machine Learning",
    "Deep Learning",
    "Natural Language Processing",
    "FastAPI",
    "LangChain",
    "LangGraph",
    "Model Context Protocol",
    "MCP",
    "Backend Development",
    "REST APIs",
    "PostgreSQL",
    "Qdrant",
    "MLOps",
    "MLflow",
    "Docker",
    "AWS",
    "Next.js",
    "SmartShelf",
    "NOVA AI Assistant",
    "AI Engineer Portfolio",
    "Software Developer Portfolio",
    "Pune",
    "India",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
  },

  authors: [
    {
      name: "Parth Dhengle",
      url: siteUrl,
    },
  ],

  creator: "Parth Dhengle",
  publisher: "Parth Dhengle",
  category: "Technology",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Parth Dhengle",
    title: "Parth Dhengle | AI Engineer & Software Developer",
    description:
      "Explore the portfolio of Parth Dhengle — AI & Software Developer building Generative AI applications, RAG systems, multi-agent workflows, and backend solutions.",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Parth Dhengle - AI Engineer & Software Developer",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Parth Dhengle | AI Engineer & Software Developer",
    description:
      "AI & Software Developer building Generative AI applications, RAG systems, multi-agent workflows, and backend solutions.",
    images: ["/opengraph-image.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${siteUrl}/#person`,
  name: "Parth Dhengle",
  url: siteUrl,
  jobTitle: "AI & Software Developer",
  description:
    "Final-year B.Tech Artificial Intelligence and Data Science student with SDE internship experience, building backend systems and Generative AI applications.",
  email: "mailto:parthdhengle12@gmail.com",
  sameAs: socialLinks,
  knowsAbout: [
    "Artificial Intelligence",
    "Machine Learning",
    "Deep Learning",
    "Generative AI",
    "Large Language Models",
    "Agentic AI",
    "Multi-Agent Systems",
    "Retrieval-Augmented Generation",
    "Natural Language Processing",
    "Python",
    "SQL",
    "FastAPI",
    "LangChain",
    "LangGraph",
    "Model Context Protocol",
    "PostgreSQL",
    "Qdrant",
    "MongoDB",
    "XGBoost",
    "LightGBM",
    "MLflow",
    "Docker",
    "Amazon Web Services",
    "Next.js",
    "Backend Development",
    "REST APIs",
    "MLOps",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: "Parth Dhengle",
  url: siteUrl,
  description:
    "Portfolio of Parth Dhengle, AI & Software Developer.",
  inLanguage: "en-IN",
  author: {
    "@id": `${siteUrl}/#person`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema).replace(/</g, "\\u003c"),
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema).replace(/</g, "\\u003c"),
          }}
        />
      </head>

      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          <SmoothScroll>{children}</SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
