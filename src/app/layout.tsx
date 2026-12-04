import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import FloatingChatbot from "@/components/common/FloatingChatbot";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import NavigationProgress from "@/components/common/NavigationProgress";
import AdminEditBar from "@/components/common/AdminEditBar";
import { getSiteSettings } from "@/lib/settings";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const allowCrawling = settings.google_indexing === "enabled";

  const keywordsArray = settings.site_keywords
    ? settings.site_keywords.split(",").map((k) => k.trim()).filter(Boolean)
    : [
        "Web Development Company",
        "Digital Marketing Agency",
        "AI Business Automation",
        "Domain and Hosting Services",
        "Enterprise SEO",
        "Bird Hills Tech",
      ];

  const siteUrl = process.env.NEXT_PUBLIC_APP_URL || process.env.NEXT_PUBLIC_SITE_URL || "https://ae.birdhillstech.com";

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: settings.site_title || "Bird Hills Tech Dubai | Enterprise Web Engineering, Branding & Digital Growth in UAE",
      template: "%s | Bird Hills Tech Dubai",
    },
    description:
      settings.site_description ||
      "Bird Hills Tech delivers Digital Marketing, AI Business Automation, Web Development, Domain & Hosting Services for smarter, scalable business growth across Dubai and the UAE.",
    keywords: keywordsArray,
    authors: [{ name: settings.company_name || "Bird Hills Tech Dubai" }],
    creator: settings.company_name || "Bird Hills Tech Dubai",
    publisher: settings.company_name || "Bird Hills Tech Dubai",
    alternates: {
      canonical: siteUrl,
      languages: {
        "en-AE": "https://ae.birdhillstech.com",
        "x-default": "https://birdhillstech.com",
      },
    },
    robots: allowCrawling
      ? {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        }
      : {
          index: false,
          follow: false,
          nocache: true,
          googleBot: {
            index: false,
            follow: false,
            noimageindex: true,
          },
        },
    openGraph: {
      type: "website",
      locale: "en_AE",
      url: siteUrl,
      siteName: settings.company_name || "Bird Hills Tech Dubai",
      title: settings.site_title || "Bird Hills Tech Dubai | Enterprise Web Engineering, Branding & Digital Growth in UAE",
      description:
        settings.site_description ||
        "Bird Hills Tech delivers Digital Marketing, AI Business Automation, Web Development, Domain & Hosting Services for smarter, scalable business growth across Dubai and the UAE.",
      images: [
        {
          url: "/images/logo-icon.png",
          width: 512,
          height: 512,
          alt: settings.company_name || "Bird Hills Tech Dubai",
        },
      ],
    },
    twitter: {
      card: "summary",
      title: settings.site_title || "Bird Hills Tech | Digital Marketing & Web Development Agency",
      description:
        settings.site_description ||
        "Bird Hills Tech delivers Digital Marketing, AI Business Automation, Web Development, Domain & Hosting Services for smarter, scalable business growth.",
      images: ["/images/logo-icon.png"],
    },
    icons: {
      icon: [
        { url: "/images/logo-icon.png", sizes: "any" },
        { url: "/favicon.ico" },
      ],
      apple: "/images/logo-icon.png",
      shortcut: "/images/logo-icon.png",
    },
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSiteSettings();

  const siteUrl = process.env.NEXT_PUBLIC_APP_URL || process.env.NEXT_PUBLIC_SITE_URL || "https://ae.birdhillstech.com";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    name: settings.company_name || "Bird Hills Tech Dubai",
    url: settings.website || siteUrl,
    logo: `${siteUrl}/images/logo-full.png`,
    image: `${siteUrl}/images/logo-full.png`,
    telephone: settings.phone,
    email: settings.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.address || "Deira - Stone Building - 122 7th A Street - Al Baraha - Dubai, UAE",
      addressLocality: "Dubai",
      addressRegion: "Dubai",
      addressCountry: "AE",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:00",
        closes: "18:00",
      },
    ],
    sameAs: [
      settings.linkedin_url,
      settings.twitter_url,
      settings.instagram_url,
      settings.github_url,
      settings.facebook_url,
      settings.youtube_url,
    ].filter(Boolean),
    areaServed: ["Dubai", "Abu Dhabi", "Sharjah", "United Arab Emirates", "GCC"],
    priceRange: "AED",
    description: settings.site_description,
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-white text-[#141414]">
        <NavigationProgress />
        <Header />
        <main className="flex-1 min-w-0 w-full">{children}</main>
        <Footer settings={settings} />
        <FloatingChatbot settings={settings} />
        <WhatsAppButton whatsappNumber={settings.whatsapp} />
        <AdminEditBar />
      </body>
    </html>
  );
}

