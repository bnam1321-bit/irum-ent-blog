import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import FloatingBar from "./components/FloatingBar";
import Footer from "./components/Footer";
import { buildMedicalClinicSchema } from "@/lib/clinic";
import { SITE_URL } from "@/lib/constants";

// 전역 구조화 데이터 (Schema.org JSON-LD — MedicalClinic + Physician E-E-A-T + WebSite)
const globalJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    buildMedicalClinicSchema(),
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "이룸이비인후과의원",
      description:
        "경기도 남양주시 진접읍 이룸이비인후과의원 공식 홈페이지 및 전문의 건강정보 블로그",
      inLanguage: "ko-KR",
      publisher: { "@id": `${SITE_URL}/#clinic` },
    },
  ],
};

// Noto Sans KR - 한글 최적화 웹폰트
const notoSansKR = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "이룸이비인후과의원 | 남양주 진접 이비인후과·소아청소년과 협진",
    template: "%s | 이룸이비인후과의원",
  },
  description:
    "남양주시 진접읍 이룸이비인후과의원. 한동열 대표원장(이비인후과 전문의·의학박사)·서정민 원장(소아청소년과 전문의) 협진. 수면다원검사(Sonata 65채널)·양압기, 어지럼증(VNG·SBT-390), 자율신경(AFT-800), 비염·축농증 수술 클리닉.",
  keywords: [
    "남양주 이비인후과",
    "진접 이비인후과",
    "이룸이비인후과",
    "이룸이비인후과의원",
    "남양주 수면다원검사",
    "진접 어지럼증",
    "AFT-800 자율신경검사",
    "남양주 비염수술",
    "진접 축농증",
    "진접 소아청소년과 협진",
  ],
  alternates: {
    canonical: SITE_URL,
    types: {
      "application/rss+xml": [
        { url: "/feed.xml", title: "이룸이비인후과의원 건강정보 RSS 피드" },
      ],
      "text/plain": [
        { url: "/llms.txt", title: "LLM Summary Context (llms.txt)" },
        { url: "/llms-full.txt", title: "LLM Full Knowledge Base (llms-full.txt)" },
      ],
    },
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: SITE_URL,
    siteName: "이룸이비인후과의원",
    title: "이룸이비인후과의원 | 남양주 진접 이비인후과·소아청소년과 협진",
    description:
      "남양주 진접 이룸이비인후과의원 — 수면다원검사(Sonata Wireless), 어지럼증(VNG·SBT-390), 자율신경(AFT-800), 비염·축농증 내시경 수술(OSSEOUNO Shaver) 클리닉.",
    images: [
      {
        url: "/images/og/og-default.png",
        width: 1200,
        height: 630,
        alt: "이룸이비인후과의원 | 남양주 진접 이비인후과·소아청소년과 협진",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "이룸이비인후과의원 | 남양주 진접 이비인후과",
    description:
      "이비인후과·소아청소년과 전문의 협진, 수면·어지럼증·자율신경·코 수술 클리닉.",
    images: ["/images/og/og-default.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${notoSansKR.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalJsonLd) }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingBar />
      </body>
    </html>
  );
}
