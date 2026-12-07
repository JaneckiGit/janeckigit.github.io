import "./globals.css";
import React from "react";
import type { Metadata } from "next";
import Script from "next/script";
import AnalyticsEvents from "./components/AnalyticsEvents";
import {
  BING_SITE_VERIFICATION,
  CLARITY_PROJECT_ID,
  COOKIEBOT_CBID,
  GOOGLE_SITE_VERIFICATION,
  GA_MEASUREMENT_ID,
  GTM_ID,
  LINKEDIN_PARTNER_ID,
} from "../lib/siteConfig";

const SITE_URL = "https://janeckimateusz.com";
const NAME = "Mateusz Janecki";
const TITLE = "Mateusz Janecki — Computer Science Student & Test Automation Intern";
const DESCRIPTION =
  "Portfolio of Mateusz Janecki — Computer Science student in Cracow, Poland, currently a Test Automation Intern at Accenture, with hands-on experience in full-stack development (Python, Django REST Framework, React), QA automation and DevOps. Certified Scrum Master (PSM I).";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | Mateusz Janecki",
  },
  description: DESCRIPTION,
  applicationName: "Mateusz Janecki Portfolio",
  authors: [{ name: NAME, url: SITE_URL }],
  creator: NAME,
  publisher: NAME,
  keywords: [
    "Mateusz Janecki",
    "Janecki Mateusz",
    "Computer Science student",
    "full-stack developer",
    "software developer",
    "Python",
    "Django REST Framework",
    "React",
    "TypeScript",
    "PostgreSQL",
    "Scrum Master",
    "PSM I",
    "portfolio",
    "QA automation",
    "test automation",
    "Test Automation Intern",
    "Accenture",
    "DevOps",
    "Azure DevOps",
    "CI/CD",
    "Cypress",
    "Selenium",
    "Java",
    "Cracow",
    "Kraków",
    "Poland",
    "IT student",
    "Cracow University of Technology",
    "Politechnika Krakowska",
    "Software Developer Kraków",
    "Test Automation Kraków",
    "QA Engineer Kraków",
    "Scrum Master Kraków",
  ],
  alternates: {
    canonical: "/",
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
  openGraph: {
    type: "profile",
    firstName: "Mateusz",
    lastName: "Janecki",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Mateusz Janecki Portfolio",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/og-image-2026-12b.jpg",
        width: 1200,
        height: 630,
        alt: TITLE,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image-2026-12b.jpg"],
  },
  category: "technology",
  // Search Console / Bing Webmaster Tools ownership meta tags (optional).
  verification: {
    ...(GOOGLE_SITE_VERIFICATION ? { google: GOOGLE_SITE_VERIFICATION } : {}),
    ...(BING_SITE_VERIFICATION ? { other: { "msvalidate.01": BING_SITE_VERIFICATION } } : {}),
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: NAME,
  alternateName: "Janecki Mateusz",
  url: SITE_URL,
  image: `${SITE_URL}/profile-2026-12b.jpg`,
  jobTitle: "Test Automation Intern",
  description: DESCRIPTION,
  email: "mailto:mateuszjanecki04@gmail.com",
  telephone: "+48537789787",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kraków",
    addressRegion: "Lesser Poland Voivodeship",
    addressCountry: "PL",
  },
  hasCredential: [
    {
      "@type": "EducationalOccupationalCredential",
      name: "Professional Scrum Master I (PSM I)",
      credentialCategory: "certification",
      recognizedBy: { "@type": "Organization", name: "Scrum.org" },
      url: "https://www.credly.com/badges/3d52d958-2d4a-4e41-9f34-4241112b1328",
    },
  ],
  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "Cracow University of Technology",
      alternateName: "Politechnika Krakowska",
    },
    {
      "@type": "CollegeOrUniversity",
      name: "Krakow University of Economics",
    },
  ],
  worksFor: [
    {
      "@type": "Organization",
      name: "Accenture",
    },
  ],
  knowsLanguage: ["Polish", "English"],
  knowsAbout: [
    "Full-stack Development",
    "Python",
    "Django REST Framework",
    "React",
    "TypeScript",
    "PostgreSQL",
    "Software Testing",
    "QA Automation",
    "DevOps",
    "CI/CD",
    "Docker",
    "Java",
    "C#",
    "Scrum",
    "Agile",
  ],
  sameAs: [
    "https://www.linkedin.com/in/mateusz-j-621b1a196/",
    "https://github.com/JaneckiGit",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="!scroll-smooth">
      <head>
        {/* Set the theme class before paint to avoid a flash of the wrong theme */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(){try{if(localStorage.getItem('theme')==='dark'){
              document.documentElement.classList.add('dark');}}catch(e){}})();
            `,
          }}
        />
        {/* Consent Mode v2 defaults, then the Cookiebot CMP (loaded here so the
            defaults are guaranteed to be set first). */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('consent', 'default', {
                ad_storage: 'denied',
                ad_user_data: 'denied',
                ad_personalization: 'denied',
                analytics_storage: 'denied',
                wait_for_update: 500
              });
              ${
                COOKIEBOT_CBID
                  ? `(function () {
                var s = document.createElement('script');
                s.id = 'Cookiebot';
                s.src = 'https://consent.cookiebot.com/uc.js';
                s.type = 'text/javascript';
                s.async = true;
                s.setAttribute('data-cbid', ${JSON.stringify(COOKIEBOT_CBID)});
                document.head.appendChild(s);
              })();`
                  : ""
              }
            `,
          }}
        />
        {/* Google Tag Manager — loaded after the consent defaults above */}
        {GTM_ID && (
          <script
            dangerouslySetInnerHTML={{
              __html: `
                (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                })(window,document,'script','dataLayer',${JSON.stringify(GTM_ID)});
              `,
            }}
          />
        )}
        {/* LinkedIn Insight Tag — only rendered when a Partner ID is configured.
            type="text/plain" + data-cookieconsent="marketing" keeps it inert
            until the visitor accepts marketing cookies in Cookiebot. */}
        {LINKEDIN_PARTNER_ID && COOKIEBOT_CBID && (
          <script
            type="text/plain"
            data-cookieconsent="marketing"
            dangerouslySetInnerHTML={{
              __html: `
                window._linkedin_partner_id = ${JSON.stringify(LINKEDIN_PARTNER_ID)};
                window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
                window._linkedin_data_partner_ids.push(window._linkedin_partner_id);
                (function(l){if(!l){window.lintrk=function(a,b){window.lintrk.q.push([a,b])};
                window.lintrk.q=[]}var s=document.getElementsByTagName("script")[0];
                var b=document.createElement("script");b.type="text/javascript";b.async=true;
                b.src="https://snap.licdn.com/li.lms-analytics/insight.min.js";
                s.parentNode.insertBefore(b,s);})(window.lintrk);
              `,
            }}
          />
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Microsoft Clarity (heatmaps + session recordings) — inert until the
            visitor accepts statistics cookies in Cookiebot. */}
        {CLARITY_PROJECT_ID && COOKIEBOT_CBID && (
          <script
            type="text/plain"
            data-cookieconsent="statistics"
            dangerouslySetInnerHTML={{
              __html: `
                (function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
                })(window,document,"clarity","script",${JSON.stringify(CLARITY_PROJECT_ID)});
              `,
            }}
          />
        )}
        {GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', ${JSON.stringify(GA_MEASUREMENT_ID)});
              `}
            </Script>
          </>
        )}
      </head>
      <body className="min-h-screen antialiased">
        {/* Google Tag Manager (noscript) */}
        {GTM_ID && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        )}
        {GA_MEASUREMENT_ID && <AnalyticsEvents />}
        {children}
      </body>
    </html>
  );
}
