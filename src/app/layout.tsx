import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mealleaf.example.com"),
  title: {
    default: "밀리프 키친 | 매일 이어가는 건강 정기배송",
    template: "%s | 밀리프 키친",
  },
  description:
    "채우는 포만감, 이어지는 건강 루틴. 샐러드·샌드위치·밸런스 도시락·오피스 케이터링을 식사 목표와 일정에 맞춰 정기배송하는 데일리 밀 브랜드 밀리프 키친.",
  keywords: [
    "샐러드 정기배송",
    "밸런스 도시락",
    "샌드위치 구독",
    "오피스 케이터링",
    "건강식 구독",
    "밀리프 키친",
  ],
  openGraph: {
    title: "밀리프 키친 | 매일 이어가는 건강 정기배송",
    description:
      "채우는 포만감, 이어지는 건강 루틴. 식사 목표와 일정에 맞춘 정기배송.",
    type: "website",
    locale: "ko_KR",
    siteName: "밀리프 키친",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f6f5ef",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" className={`${outfit.variable} h-full antialiased`}>
      <head>
        <link
          rel="preconnect"
          href="https://cdn.jsdelivr.net"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css"
        />
      </head>
      <body className="min-h-full flex flex-col bg-cream text-ink">
        {children}
      </body>
    </html>
  );
}
