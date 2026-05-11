import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "闪回收 | 二手手机回收与出售",
  description:
    "闪回收提供二手手机回收、验机、寄售和严选现货出售。在线估价，门店验机，当日打款。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
