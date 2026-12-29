import Link from "@/components/transition-link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"

export type PortfolioCardProps = {
  href?: string
  title: string
  categories?: string[] | string
  image?: string | null
  imageAlt?: string
  className?: string
}

export function PortfolioCard({ href, title, categories, image, imageAlt, className }: PortfolioCardProps) {
  const renderedCategories = Array.isArray(categories) ? categories.join(" · ") : categories
  const rawSrc = image || "/placeholder.svg"
  // Encode path segments so filenames with spaces/commas work with next/image in prod.
  const imageSrc = rawSrc.startsWith("/media/")
    ? `/media/${rawSrc
        .slice("/media/".length)
        .split("/")
        .map((segment) => encodeURIComponent(decodeURIComponent(segment)))
        .join("/")}`
    : rawSrc

  const content = (
    <div className={cn("group", className)} data-cursor-variant="portfolio">
      <div
        data-portfolio-frame
        className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.75rem] bg-muted ring-1 ring-foreground/8 transition-shadow duration-500 group-hover:shadow-[0_30px_60px_-25px_rgb(163_0_152/0.45)]"
      >
        {/* The wider wrapper leaves room for the sideways parallax on the homepage row. */}
        <div data-portfolio-image className="absolute inset-y-0 -inset-x-[8%]">
          <Image
            src={imageSrc}
            alt={imageAlt || title}
            fill
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 60vw, 640px"
            loading="lazy"
            quality={70}
            unoptimized={imageSrc.endsWith(".gif")}
            draggable={false}
            className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
          />
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 px-1 pt-5">
        <div className="min-w-0">
          <div className="line-clamp-1 text-xl font-semibold tracking-tight md:text-2xl">{title}</div>
          {renderedCategories ? (
            <div className="mt-1 line-clamp-1 text-sm text-muted-foreground">{renderedCategories}</div>
          ) : null}
        </div>
        {/* The arrow is swapped for a second one flying in from below on hover. */}
        <span
          aria-hidden
          className="relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-full border transition-colors duration-300 group-hover:border-brand-purple group-hover:bg-brand-purple group-hover:text-white rtl:-scale-x-100"
        >
          <ArrowUpRight className="col-start-1 row-start-1 size-5 transition-transform duration-500 ease-out group-hover:-translate-y-8 group-hover:translate-x-8" />
          <ArrowUpRight className="col-start-1 row-start-1 size-5 -translate-x-8 translate-y-8 transition-transform duration-500 ease-out group-hover:translate-x-0 group-hover:translate-y-0" />
        </span>
      </div>
    </div>
  )

  return href ? (
    <Link href={href} key={`card-${title}`} data-animate data-cursor-variant="portfolio" className="block cursor-none rounded-[1.75rem]">
      {content}
    </Link>
  ) : (
    content
  )
}
