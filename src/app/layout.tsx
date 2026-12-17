import type { Metadata } from "next";
import "./globals.css";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v14-appRouter";
import Header from "@/app/components/Header";
import Footer from "@/app/components/footer";
import DisableCopy from "./components/DisableCopy";

const siteUrl = "https://www.saturdayworkshops.com";
const siteTitle = "SaturdayWorkshops-Life Skills Learning";
const siteDescription = "We're here to help you succeed";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  // Home page canonical. Every other page sets its own `alternates.canonical`.
  alternates: { canonical: "/" },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    siteName: "Saturday Workshops",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: siteTitle,
    description: siteDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AppRouterCacheProvider>
          {/* <DisableCopy /> */}
          <Header />
          <main style={{ paddingTop: "65px" }}>{children}</main>
          <Footer />
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}