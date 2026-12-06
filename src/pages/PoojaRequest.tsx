import { PoojaRequestBlock } from "@/components/pooja/PoojaRequestBlock";
import { SeoHead } from "@/components/site/SeoHead";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Wordmark } from "@/components/site/Wordmark";
import { ROUTES } from "@/lib/routes";

export default function PoojaRequest() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SeoHead
        title="Request a Pooja · Peak"
        description="Tell us the pooja, where it should be performed, and when you need it. Peak confirms the details with you."
        keywords={["request a pooja", "book pooja", "vedic pooja", "online puja"]}
        path={ROUTES.poojaRequest}
      />
      <header className="border-b border-border">
        <div className="container-peak py-6">
          <Wordmark />
        </div>
      </header>
      <main className="flex-1 py-16 md:py-20">
        <div className="container-peak max-w-xl">
          <PoojaRequestBlock />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
