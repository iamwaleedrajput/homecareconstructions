import type { Metadata } from "next";
import "./@assets/scss/style.scss";
import "aos/dist/aos.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import SplashScreen from "./components/SplashScreen";
import AOSProvider from "./components/AOSProvider";
import { siteOrigin } from "@/lib/seo";
import { getGlobal } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: siteOrigin,
  verification: {
    google: "6F-hiBWgHklkRJnkJYy386hrDkgpRlj7S8c9RUInYFo",
  },
};

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const global = await getGlobal();

  return (
    <html lang="en">
      <body>
        <SplashScreen content={global} />
        <AOSProvider />
        <Navbar content={global} />
        {children}
        <Footer content={global} />
      </body>
    </html>
  );
}
