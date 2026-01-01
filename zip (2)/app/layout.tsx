import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: {
    default: "기업보험플러스 - 기업보험 전문 컨설팅",
    template: "%s | 기업보험플러스",
  },
  description:
    "손해보험사 법인영업부 출신 전문가가 제공하는 맞춤형 기업보험 솔루션. 제조업, 건설업, IT업 등 업종별 특화 보험상품 상담 및 견적 서비스.",
  keywords: [
    "기업보험",
    "사업자보험",
    "영업배상책임보험",
    "화재보험",
    "근재보험",
    "사이버보험",
    "임원배상책임보험",
    "생산물배상책임보험",
    "의료배상책임보험",
    "건설공사보험",
    "전문인배상책임보험",
    "기업중대사고배상책임보험",
    "재산종합보험",
    "단체상해보험",
    "개인정보보호배상책임보험",
    "적하보험",
    "운송보험",
    "드론보험",
    "의료기기배상책임보험",
  ],
  authors: [{ name: "기업보험플러스" }],
  creator: "기업보험플러스",
  publisher: "기업보험플러스",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://giupinsu.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "기업보험플러스 - 기업보험 전문 컨설팅",
    description: "손해보험사 법인영업부 출신 전문가가 제공하는 맞춤형 기업보험 솔루션",
    url: "https://giupinsu.com",
    siteName: "기업보험플러스",
    locale: "ko_KR",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "기업보험플러스 - 기업보험 전문 컨설팅",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "기업보험플러스 - 기업보험 전문 컨설팅",
    description: "손해보험사 법인영업부 출신 전문가가 제공하는 맞춤형 기업보험 솔루션",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "dcmT4z980bz473dDGfWMD5hrjjug2nZwDWpNjDkMeg8",
    other: {
      "naver-site-verification": "your-naver-verification-code",
    },
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <head>
        <link rel="canonical" href="https://giupinsu.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "기업보험플러스",
              url: "https://giupinsu.com",
              logo: "https://giupinsu.com/logo.png",
              description: "손해보험사 법인영업부 출신 전문가가 제공하는 맞춤형 기업보험 솔루션",
              telephone: "02-6464-3256",
              email: "giupinsu@gmail.com", // Updated email address
              address: {
                "@type": "PostalAddress",
                streetAddress: "테헤란로 114, 역삼빌딩", // Updated address
                addressLocality: "강남구",
                addressRegion: "서울시",
                addressCountry: "KR",
              },
              sameAs: ["https://blog.naver.com/giupinsu", "https://www.facebook.com/giupinsu"],
              serviceArea: {
                "@type": "Country",
                name: "대한민국",
              },
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "기업보험 상품",
                itemListElement: [
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "영업배상책임보험",
                      description: "영업활동 중 제3자에게 입힌 손해를 보상하는 보험",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "화재보험",
                      description: "화재, 폭발, 자연재해로 인한 손해를 보상하는 보험",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "사이버보험",
                      description: "사이버 공격 및 개인정보 유출로 인한 손해를 보상하는 보험",
                    },
                  },
                ],
              },
            }),
          }}
        />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  )
}
