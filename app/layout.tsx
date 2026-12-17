import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "내 대시보드",
    template: "%s · 내 대시보드",
  },
  description: "개인용 비공개 대시보드",
  applicationName: "내 대시보드",
  robots: { index: false, follow: false },
  formatDetection: { telephone: false },
  // 폰 홈 화면에 추가했을 때 앱처럼(주소창 없이) 열리도록 한다.
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "내 대시보드",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover", // 안전 영역(safe-area)까지 배경을 채우고 env() 인셋으로 여백을 준다
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full w-full max-w-full flex-col overflow-x-clip bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
        {children}
      </body>
    </html>
  );
}
