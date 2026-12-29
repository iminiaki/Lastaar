import { PostCard } from "@/components/blog/post-card"
import type { Locale } from "@/lib/i18n"
import { RevealOnScroll } from "@/components/gsap/reveal"
import { SplitHeading } from "@/components/motion/split-heading"
import { getDictionary } from "@/lib/i18n"
import { findPosts } from "@/lib/payload-queries"

export async function LatestPosts({
  locale,
  title,
  subtitle,
  baseHref,
}: {
  locale: Locale
  title: string
  subtitle: string
  baseHref: string
}) {
  const [{ docs: posts }, dict] = await Promise.all([
    findPosts({ locale, limit: 4, depth: 1 }),
    getDictionary(locale),
  ])

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid items-end gap-5 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <SplitHeading text={title} className="section-title" />
          <p className="max-w-md text-pretty text-lg leading-relaxed text-muted-foreground lg:justify-self-end">{subtitle}</p>
        </div>
        <RevealOnScroll className="mt-12 md:mt-16" staggerChildren>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {posts.map((p) => (
              <div key={(p as any).slug} className="h-full">
                <PostCard
                  href={`${baseHref}/blog/${(p as any).slug}`}
                  title={(p as any).title}
                  excerpt={(p as any).excerpt}
                  imageUrl={(p as any).image?.url}
                  createdAt={(p as any).createdAt}
                  readingTime={(p as any).readingTime}
                  locale={locale}
                  labels={{ readTimeSuffix: dict.blogDetail.readTimeSuffix, authorAlt: (dict as any)?.common?.authorAlt }}
                  author={{
                    name: ((p as any).author && typeof (p as any).author === "object") ? (p as any).author.name : undefined,
                    avatar: ((p as any).author && typeof (p as any).author === "object") ? (p as any).author.image?.url : undefined,
                  }}
                  categories={Array.isArray((p as any).categories)
                    ? (p as any).categories.map((c: any) => {
                        if (c && typeof c === "object") {
                          const name = c.name
                          if (name && typeof name === "object" && name[locale]) return name[locale]
                          if (typeof name === "string") return name
                        }
                        return undefined
                      }).filter(Boolean)
                    : undefined}
                />
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  )
}
