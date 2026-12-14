import type { Metadata, Viewport } from "next";
import { Josefin_Sans } from "next/font/google";
import "@/app/_styles/globals.css";
import Header from "@/app/_components/header";
import Footer from "@/app/_components/footer";
import ThemeScript from "@/app/_components/theme-script";
import { APP_DESCRIPTION, APP_NAME, APP_TAGLINE } from "@/app/_lib/constants";

const josefin = Josefin_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-josefin",
});

export const metadata: Metadata = {
  title: {
    template: `%s | ${APP_NAME}`,
    default: `${APP_NAME} - ${APP_TAGLINE}`,
  },
  description: APP_DESCRIPTION,
  applicationName: APP_NAME,
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF5F0" },
    { media: "(prefers-color-scheme: dark)", color: "#141C24" },
  ],
};

export default function RootLayout({ children }: ChildrenProps) {
  return (
    <html lang="en" className={`${josefin.variable} dark no-scrollbar`} style={{ colorScheme: "dark" }} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className="relative isolate flex min-h-svh flex-col">
        <Header />
        <main className="flex-1 px-4 py-10 sm:px-8 sm:py-14">
          <div className="mx-auto max-w-7xl">{children}</div>
        </main>
        <Footer />
      </body>
    </html>
  );
}
