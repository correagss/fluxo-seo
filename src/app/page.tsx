import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { Cases } from "@/components/sections/cases";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { Method } from "@/components/sections/method";
import { Services } from "@/components/sections/services";
import { site } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          "@type": "Organization",
          name: site.name,
          url: site.url,
          description: site.description,
          logo: `${site.url}/icon.svg`,
        }}
      />
      <Hero />
      <Services />
      <Cases />
      <Method />
      <Contact />
    </>
  );
}
