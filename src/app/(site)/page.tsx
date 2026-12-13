import HomeView from "./home";
import { getGlobal } from "@/lib/site";
import { pageMetadata, siteOrigin } from "@/lib/seo";

export async function generateMetadata() {
  const global = await getGlobal();
  return pageMetadata("/", global.seo, global.siteName);
}

export default async function Home() {
  const global = await getGlobal();
  const business = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: global.siteName,
    url: siteOrigin.href,
    description: global.seo.metaDescription,
    telephone: global.phoneDisplay,
    email: global.email,
    address: global.address,
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(business).replace(/</g, "\\u003c"),
        }}
      />
      <HomeView />
    </div>
  );
}
