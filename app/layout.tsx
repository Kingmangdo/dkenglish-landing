import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";

const notoSans = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-noto"
});

export const metadata: Metadata = {
  title: "독강영어 | 김포 운양동 중·고등 영어학원",
  description:
    "김포 운양동 영어학원 독강영어는 운양동 중등 영어·운양동 고등 영어를 깊이 있는 학습과 효율로 연결합니다. 김포 영어학원 상담, 레벨 진단, 커리큘럼 문의를 지금 확인하세요.",
  openGraph: {
    title: "독강영어 | 김포 운양동 중·고등 영어학원",
    description:
      "한 문제를 끝까지 이해시키는 수업. 김포 운양동 영어학원 독강영어의 진단-설계-훈련-피드백 시스템을 확인하세요.",
    type: "website",
    locale: "ko_KR"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={notoSans.variable}>
      <body className="font-sans">{children}</body>
    </html>
  );
}

