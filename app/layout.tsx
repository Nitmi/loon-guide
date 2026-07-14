import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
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

export const viewport: Viewport = {
  themeColor: "#f7f8f4",
  colorScheme: "light",
};

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("host") ??
    "localhost:3000";
  const protocol =
    requestHeaders.get("x-forwarded-proto") ??
    (host.startsWith("localhost") ? "http" : "https");
  const metadataBase = new URL(`${protocol}://${host}`);

  return {
    metadataBase,
    title: "Loon 新手上路｜5 步完成基础配置",
    description:
      "面向第一次使用 Loon 的新手教程：导入 Nitmi 配置、完成必要设置、添加机场节点、安装插件并开始使用。",
    icons: {
      icon: "/favicon.png",
      shortcut: "/favicon.png",
    },
    openGraph: {
      type: "website",
      locale: "zh_CN",
      title: "Loon 新手上路",
      description: "跟着 5 个步骤完成基础配置、节点和常用插件。",
      images: [
        {
          url: "/og.png",
          width: 1200,
          height: 630,
          alt: "Loon 新手上路，5 步完成基础配置",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Loon 新手上路",
      description: "跟着 5 个步骤完成基础配置、节点和常用插件。",
      images: ["/og.png"],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
