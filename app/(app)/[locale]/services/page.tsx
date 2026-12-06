import Link from "next/link"
import Image from "next/image"
import { ArrowRight, CheckCircle2, Globe2, Languages, ReceiptText, Sparkles } from "lucide-react"
import { getDictionary, isLocale, isRTL, type Locale } from "@/lib/i18n"
import { services } from "@/lib/content"
import { RevealOnScroll } from "@/components/gsap/reveal"
import { Button } from "@/components/ui/button"
import { buildPageMetadata } from "@/lib/metadata"
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildItemListSchema,
  buildWebPageSchema,
  JsonLd,
} from "@/lib/seo-schema"
import {
  formatPrice,
  getStartingPrice,
  localize,
  localizeList,
  serviceContents,
  servicesHub,
  serviceUi,
} from "@/lib/services"
import {
  FaqList,
  ReviewCards,
  SectionHeading,
  ServicePortfolio,
  StatStrip,
} from "@/components/services/service-sections"
import { landingCard, landingContents, landingUi } from "@/lib/services/landing"
import { localeHref } from "@/lib/locale-path"
import { localePrefix } from "@/lib/locale-path"

export const revalidate = 3600

type Params = { params: Promise<{ locale: string }> }

const whyIcons = [Languages, Sparkles, ReceiptText]
const hubReviewNames = ["Dr Ramin Ajami", "Salar Azmoon", "Sepehr Rajabi"]
const hubPortfolioCategories = ["website", "ecommerce", "Web Design", "UI-Design", "seo"]

async function resolveLocale(params: Params["params"]): Promise<Locale> {
  const { locale } = await params
  return isLocale(locale) ? locale : "en"
}

export async function generateMetadata({ params }: Params) {
  const locale = await resolveLocale(params)
  return buildPageMetadata({
    locale,
    title: localize(servicesHub.seoTitle, locale),
    description: localize(servicesHub.metaDescription, locale),
    path: "/services",
  })
}

function navTitle(slug: string, locale: Locale) {
  return services.find((s) => s.slug === slug)?.title[locale] ?? slug
}

export default async function ServicesPage({ params }: Params) {
  const locale = await resolveLocale(params)
  const rtl = isRTL(locale)
  const t = serviceUi[locale]
  const dict = await getDictionary(locale)
  const base = localePrefix(locale)
  const hub = servicesHub
  const path = `${base}/services`
  const faqs = hub.faqs.map((faq) => ({ question: localize(faq.q, locale), answer: localize(faq.a, locale) }))
  const [colService, colPrice, colPlans] = localizeList(hub.plansColumns, locale)

  return (
    <div className="container mx-auto px-4 pb-16 pt-6 md:pb-24" dir={rtl ? "rtl" : "ltr"}>
      <JsonLd
        data={[
          buildWebPageSchema({
            locale,
            path,
            title: localize(hub.seoTitle, locale),
            description: localize(hub.metaDescription, locale),
            type: "CollectionPage",
            breadcrumb: true,
            mainEntity: `https://lastaar.com${path}#services`,
          }),
          buildBreadcrumbSchema([
            { name: dict.nav.home, path: base },
            { name: dict.nav.services, path },
          ]),
          buildItemListSchema(
            serviceContents.map((s) => ({ name: navTitle(s.slug, locale), path: `${base}/services/${s.slug}` })),
            { id: `${path}#services`, name: dict.nav.services, idSuffix: "#service" }
          ),
          buildFaqSchema(faqs),
        ]}
      />

      {/* Hero: not wrapped in a reveal animation, so the H1 paints immediately (LCP). */}
      <div>
        <section className="relative overflow-hidden rounded-3xl border bg-card/60 p-6 shadow-sm md:p-10">
          <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
          <div aria-hidden className="absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
          <div className="relative max-w-3xl">
            <p className="mb-3 text-sm font-medium text-fuchsia-700 dark:text-fuchsia-300">{localize(hub.eyebrow, locale)}</p>
            <h1 className="text-balance text-3xl font-bold tracking-tight sm:text-5xl">{localize(hub.h1, locale)}</h1>
            <p className="mt-5 text-base leading-8 text-muted-foreground">{localize(hub.intro, locale)}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild>
                <Link href={`${base}/contact`}>
                  {t.getProposal}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <a href="#prices">{t.seePlans}</a>
              </Button>
            </div>
          </div>
        </section>
      </div>

      <div className="mt-6">
        <StatStrip stats={dict.hero.stats} />
      </div>

      {/* Services */}
      <section className="mt-16" aria-labelledby="services-list">
        <SectionHeading id="services-list" title={localize(hub.servicesTitle, locale)} />
        <RevealOnScroll staggerChildren>
          <div className="grid gap-6 md:grid-cols-2">
            {serviceContents.map((service, index) => {
              const href = `${base}/services/${service.slug}`
              const image = services.find((s) => s.slug === service.slug)?.image
              const number = new Intl.NumberFormat(locale === "fa" ? "fa-IR" : "en", { minimumIntegerDigits: 2 }).format(index + 1)
              return (
                <article
                  key={service.slug}
                  data-animate
                  className="group relative isolate flex flex-col overflow-hidden rounded-[1.75rem] border bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brand-purple/35 hover:shadow-[0_32px_70px_-32px_rgb(163_0_152/0.55)]"
                >
                  {/* Media */}
                  <div className="relative aspect-[16/8] overflow-hidden bg-[linear-gradient(135deg,#0b0b2e,#1a0b3d)] [mask-image:linear-gradient(to_bottom,black_45%,transparent)]">
                    {service.heroImage ? (
                      <Image
                        src={service.heroImage}
                        alt={service.heroAlt ? localize(service.heroAlt, locale) : ""}
                        fill
                        sizes="(max-width: 768px) 100vw, 600px"
                        className="object-cover object-[80%_center] transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                      />
                    ) : image ? (
                      <Image src={image} alt="" width={120} height={120} className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 object-contain" />
                    ) : null}
                    <span className="absolute start-5 top-5 rounded-full bg-black/45 px-3 py-1 text-xs font-semibold tracking-wider text-white ring-1 ring-white/15 backdrop-blur-md">
                      {number}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="relative -mt-6 md:-mt-10 flex flex-1 flex-col px-6 pb-6 md:px-8 md:pb-8">
                    <h3 className="text-2xl font-bold tracking-tight md:text-[1.7rem]">
                      <Link href={href} className="outline-none after:absolute after:inset-0 after:content-['']">
                        {navTitle(service.slug, locale)}
                      </Link>
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">{localize(service.intro, locale)}</p>

                    <ul className="mb-7 mt-5 flex flex-wrap gap-2">
                      {localizeList(service.hubPoints, locale).map((point) => (
                        <li
                          key={point}
                          className="inline-flex items-center gap-1.5 rounded-full border bg-muted/50 px-3 py-1.5 text-xs font-medium text-foreground/85"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-brand-accent" />
                          {point}
                        </li>
                      ))}
                    </ul>

                    {/* Footer */}
                    <div className="mt-auto flex flex-wrap items-end justify-between gap-4 border-t pt-5">
                      <div>
                        <p className="text-xs text-muted-foreground">{t.from}</p>
                        <p className="mt-0.5 text-lg font-bold text-brand-accent">{formatPrice(service.startingUsd, locale)}</p>
                      </div>
                      <div className="relative z-10 flex flex-wrap items-center gap-2">
                        <Button asChild size="sm" variant="outline">
                          <Link href={`${href}#pricing`}>{t.pricing}</Link>
                        </Button>
                        <Button asChild size="sm">
                          <Link href={href}>
                            {t.viewService}
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </RevealOnScroll>
      </section>

      {/* Why Lastaar */}
      <section className="mt-16" aria-labelledby="why">
        <SectionHeading id="why" title={localize(hub.whyTitle, locale)} />
        <div className="grid gap-4 md:grid-cols-3">
          {hub.why.map((item, index) => {
            const Icon = whyIcons[index] ?? Globe2
            return (
              <div key={item.title.en} className="rounded-2xl border bg-card/60 p-6 backdrop-blur">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border bg-background text-fuchsia-700 dark:text-fuchsia-300">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold">{localize(item.title, locale)}</h3>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{localize(item.body, locale)}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Process */}
      <section className="mt-16" aria-labelledby="hub-process">
        <SectionHeading id="hub-process" title={localize(hub.processTitle, locale)} />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {hub.process.map((step, index) => (
            <li key={step.title.en} className="rounded-2xl border bg-card/60 p-5 backdrop-blur">
              <span className="flex h-9 w-8 items-center justify-center bg-primary/10 [clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)] text-sm font-semibold text-fuchsia-700 dark:text-fuchsia-300">
                {(index + 1).toLocaleString(locale === "fa" ? "fa-IR" : "en-US")}
              </span>
              <h3 className="mt-4 font-semibold">{localize(step.title, locale)}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{localize(step.body, locale)}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Solution, industry and enterprise pages */}
      {(["solution", "industry"] as const).map((kind) => {
        const pages = landingContents.filter((page) => page.kind === kind || (kind === "industry" && page.kind === "enterprise"))
        const title = kind === "solution" ? landingUi.solutionsTitle : landingUi.industriesTitle
        return (
          <section key={kind} className="mt-16" aria-labelledby={`hub-${kind}`}>
            <SectionHeading id={`hub-${kind}`} title={localize(title, locale)} />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {pages.map((page) => {
                const card = landingCard(page, locale, (path) => localeHref(locale, path))
                return (
                  <Link
                    key={page.slug}
                    href={card.href}
                    className="group flex flex-col rounded-2xl border bg-card/60 p-6 backdrop-blur transition-colors hover:border-primary/40"
                  >
                    <h3 className="text-lg font-semibold">{card.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">{localize(page.seoTitle, locale)}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-fuchsia-700 dark:text-fuchsia-300">
                      {card.price}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
                    </span>
                  </Link>
                )
              })}
            </div>
          </section>
        )
      })}

      {/* Prices at a glance */}
      <section id="prices" className="mt-16 scroll-mt-24" aria-labelledby="prices-title">
        <SectionHeading id="prices-title" title={localize(hub.plansTitle, locale)} subtitle={localize(hub.plansSubtitle, locale)} />
        <div className="overflow-x-auto rounded-2xl border bg-card/60 backdrop-blur">
          <table className="w-full min-w-[560px] text-sm">
            <thead>
              <tr className="border-b text-start text-xs uppercase tracking-wide text-muted-foreground">
                <th scope="col" className="p-4 text-start font-medium">{colService}</th>
                <th scope="col" className="p-4 text-start font-medium">{colPrice}</th>
                <th scope="col" className="p-4 text-start font-medium">{colPlans}</th>
              </tr>
            </thead>
            <tbody>
              {serviceContents.map((service) => (
                <tr key={service.slug} className="border-b last:border-0">
                  <th scope="row" className="p-4 text-start font-semibold">
                    <Link href={`${base}/services/${service.slug}#pricing`} className="hover:text-primary">
                      {navTitle(service.slug, locale)}
                    </Link>
                  </th>
                  <td className="whitespace-nowrap p-4 font-medium">{getStartingPrice(service, locale)}</td>
                  <td className="p-4 text-muted-foreground">
                    {service.plans.map((plan) => localize(plan.name, locale)).join(" · ")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Proof */}
      <ServicePortfolio
        locale={locale}
        categories={hubPortfolioCategories}
        heading={{ title: t.selectedWork, subtitle: t.selectedWorkSubtitle }}
      />

      <section className="mt-16" aria-labelledby="hub-reviews">
        <SectionHeading id="hub-reviews" title={t.reviews} subtitle={t.reviewsSubtitle} />
        <ReviewCards locale={locale} names={hubReviewNames} />
      </section>

      {/* FAQ */}
      <section className="mt-16 grid gap-8 lg:grid-cols-12" aria-labelledby="hub-faq">
        <div className="lg:col-span-4">
          <SectionHeading id="hub-faq" title={t.faq} subtitle={t.faqSubtitle} />
        </div>
        <div className="lg:col-span-8">
          <FaqList faqs={faqs} />
        </div>
      </section>

      {/* CTA */}
      <RevealOnScroll className="mt-16">
        <section className="relative overflow-hidden rounded-3xl border bg-primary p-6 text-primary-foreground shadow-lg md:p-8">
          <div aria-hidden className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-white/20 blur-3xl" />
          <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold">{localize(hub.cta.title, locale)}</h2>
              <p className="mt-2 max-w-2xl text-sm leading-7 text-primary-foreground/80">{localize(hub.cta.body, locale)}</p>
            </div>
            <Button asChild variant="secondary" className="shrink-0">
              <Link href={`${base}/contact`}>{t.getProposal}</Link>
            </Button>
          </div>
        </section>
      </RevealOnScroll>
    </div>
  )
}
