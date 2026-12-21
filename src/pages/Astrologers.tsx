import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { SeoHead } from "@/components/site/SeoHead";
import { SiteBreadcrumbs } from "@/components/site/SiteBreadcrumbs";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Wordmark } from "@/components/site/Wordmark";
import { ASTROLOGERS, LINEAGE_PARAGRAPHS, type Astrologer } from "@/lib/astrologers";
import { breadcrumbsForPath } from "@/lib/pages";
import { ROUTES } from "@/lib/routes";
import { productSeoKeywords } from "@/lib/seo";

/** Placeholder until the booking flow is wired. */
const BookButton = ({ name }: { name: string }) => (
  <button
    type="button"
    data-astrologer={name}
    className="inline-flex items-center justify-center h-11 px-8 bg-gold text-ink font-mono text-xs uppercase tracking-[0.18em] hover:opacity-90 transition-opacity"
  >
    Book a session
  </button>
);

const Section = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="mt-8">
    <p className="eyebrow mb-2">{label}</p>
    {children}
  </div>
);

/** Renders paragraphs; **double asterisks** bold a phrase. */
const Paragraphs = ({ items }: { items: string[] }) => (
  <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
    {items.map((p) => (
      <p key={p}>
        {p.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
          part.startsWith("**") && part.endsWith("**") ? (
            <strong key={i} className="font-semibold text-ink">
              {part.slice(2, -2)}
            </strong>
          ) : (
            part
          ),
        )}
      </p>
    ))}
  </div>
);

const AstrologerCard = ({ a, hero }: { a: Astrologer; hero: boolean }) => (
  <article
    id={a.slug}
    className={`grid gap-8 md:gap-12 border-t border-border pt-12 ${
      hero ? "md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]" : "md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]"
    }`}
  >
    <div>
      <img
        src={a.photo}
        alt={a.name}
        loading={hero ? "eager" : "lazy"}
        className={`w-full object-cover rounded-sm ${hero ? "aspect-square" : "aspect-[3/4]"}`}
      />
    </div>
    <div>
      <h2 className={`font-display text-ink leading-tight ${hero ? "text-4xl md:text-5xl" : "text-3xl md:text-4xl"}`}>
        {a.name}
      </h2>
      <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-clay">{a.title}</p>

      <Section label="Introduction">
        <Paragraphs items={a.introduction} />
      </Section>
      <Section label="Life experience">
        <Paragraphs items={a.experience} />
      </Section>
      <Section label="Areas of interest">
        <Paragraphs items={a.interests} />
      </Section>
      <Section label="Gurus">
        <ul className="text-base leading-relaxed text-muted-foreground space-y-1">
          {a.gurus.map((g) => (
            <li key={g}>{g}</li>
          ))}
        </ul>
      </Section>
      {a.languages ? (
        <Section label="Languages">
          <p className="text-base leading-relaxed text-muted-foreground">{a.languages}</p>
        </Section>
      ) : null}
      <Section label="Fees">
        {a.fees ? (
          <dl className="max-w-md text-base leading-relaxed text-muted-foreground">
            {a.fees.map((f) => (
              <div key={f.label} className="flex items-baseline justify-between gap-6 border-b border-border py-2">
                <dt>{f.label}</dt>
                <dd className="font-semibold text-ink">{f.amount}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="text-base leading-relaxed text-muted-foreground">To be announced.</p>
        )}
      </Section>

      <div className="mt-10">
        <BookButton name={a.name} />
      </div>
    </div>
  </article>
);

const Astrologers = () => (
  <div className="min-h-screen bg-background text-foreground flex flex-col">
    <SeoHead
      title="Astrologers - Peak"
      description="Book a private 1-on-1 session with a Peak Life astrologer, trained in the Sri Achyutananda Das tradition of Vedic Jyotish led by Pt. Sanjay Rath."
      keywords={productSeoKeywords("astrologers", "book astrologer", "vedic astrologer consultation")}
      path={ROUTES.astrologers}
    />
    <header className="border-b border-border">
      <div className="container-peak flex items-center justify-between py-6">
        <Wordmark />
        <Link
          to={ROUTES.home}
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-clay hover:text-ink transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Home
        </Link>
      </div>
    </header>

    <main className="flex-1 py-16 md:py-20">
      <div className="container-peak">
        <SiteBreadcrumbs crumbs={breadcrumbsForPath(ROUTES.astrologers, "Astrologers")} />
        <p className="eyebrow mb-4">Private 1-on-1 sessions</p>
        <h1 className="font-display text-4xl md:text-6xl leading-tight text-ink">Astrologers</h1>
        <div className="mt-8 max-w-3xl space-y-4 text-base md:text-lg leading-relaxed text-muted-foreground">
          {LINEAGE_PARAGRAPHS.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <div className="mt-16 space-y-16">
          {ASTROLOGERS.map((a, i) => (
            <AstrologerCard key={a.slug} a={a} hero={i === 0} />
          ))}
        </div>
      </div>
    </main>
    <SiteFooter />
  </div>
);

export default Astrologers;
