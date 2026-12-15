import type { Metadata, Viewport } from "next";
import { Josefin_Sans } from "next/font/google";
import "@/app/_styles/globals.css";
import Providers from "@/app/_components/providers";
import ThemeScript from "@/app/_components/theme-script";
import { APP_DESCRIPTION, APP_NAME, APP_TAGLINE, SITE_URL } from "@/app/_lib/constants";

const josefin = Josefin_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-josefin",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: `%s | ${APP_NAME}`,
    default: `${APP_NAME} - ${APP_TAGLINE}`,
  },
  description: APP_DESCRIPTION,
  applicationName: APP_NAME,
  openGraph: {
    type: "website",
    siteName: APP_NAME,
    locale: "en_US",
    title: `${APP_NAME} - ${APP_TAGLINE}`,
    description: APP_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: `${APP_NAME} - ${APP_TAGLINE}`,
    description: APP_DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF5F0" },
    { media: "(prefers-color-scheme: dark)", color: "#141C24" },
  ],
};

export default function RootLayout({ children }: ChildrenProps) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${josefin.variable} dark no-scrollbar motion-safe:scroll-smooth`} style={{ colorScheme: "dark" }} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className="relative isolate flex min-h-svh flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
