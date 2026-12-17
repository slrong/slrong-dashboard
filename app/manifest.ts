import type { MetadataRoute } from "next";

// 폰 홈 화면에 추가했을 때 앱처럼 열리도록 하는 최소 매니페스트.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "내 대시보드",
    short_name: "대시보드",
    description: "개인용 비공개 대시보드",
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
