import type { ReactNode } from "react"

import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Film,
  ImageIcon,
  MessageCircle,
  Scissors,
  Send,
  Sparkles,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

import { GaClickLink } from "@/components/marketing/ga-click-link"
import type { GaClickLocation } from "@/lib/analytics"
import {
  type FAQItem,
  type LicenseOffer,
  type SupportChannel,
  type Tool,
  activeLicenseTier,
  foundingSoldOut,
  regularPreOrderViaSupport,
  getLicenseCtaHref,
  getSupportUrl,
  licenseCtaLabel,
} from "@/lib/site-content"
import { cn } from "@/lib/utils"

type ActionLinkProps = {
  href: string
  children: ReactNode
  variant?: "primary" | "secondary" | "light" | "text"
  className?: string
  external?: boolean
  analyticsLocation?: GaClickLocation
}

export function ActionLink({
  href,
  children,
  variant = "primary",
  className,
  external = false,
  analyticsLocation,
}: ActionLinkProps) {
  const classes = cn("action-link", `action-link--${variant}`, className)

  if (external) {
    return (
      <GaClickLink
        analyticsLocation={analyticsLocation}
        className={classes}
        href={href}
        rel="noreferrer"
        target="_blank"
      >
        {children}
      </GaClickLink>
    )
  }

  return (
    <Link className={classes} href={href}>
      {children}
    </Link>
  )
}

export function SupportLink({
  analyticsLocation,
  channel,
  children,
  className,
  variant = "light",
}: {
  analyticsLocation?: GaClickLocation
  channel: SupportChannel
  children: ReactNode
  className?: string
  variant?: ActionLinkProps["variant"]
}) {
  const href = getSupportUrl(channel)

  if (!href) {
    return (
      <span
        aria-disabled="true"
        className={cn("action-link", "action-link--muted", className)}
        title="Support link will be connected before launch"
      >
        {children}
      </span>
    )
  }

  return (
    <ActionLink
      analyticsLocation={analyticsLocation}
      className={className}
      external
      href={href}
      variant={variant}
    >
      {children}
    </ActionLink>
  )
}

const toolIcons: Record<Tool["icon"], LucideIcon> = {
  film: Film,
  image: ImageIcon,
  scissors: Scissors,
  sparkles: Sparkles,
}

export function ToolIcon({ icon }: { icon: Tool["icon"] }) {
  const Icon = toolIcons[icon]
  return <Icon aria-hidden="true" />
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow?: string
  title: string
  description?: string
  align?: "left" | "center"
}) {
  return (
    <div className={cn("section-heading", `section-heading--${align}`)}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2>{title}</h2>
      {description ? (
        <p className="section-heading__description">{description}</p>
      ) : null}
    </div>
  )
}

type MediaSlotProps = {
  alt: string
  detail: string
  eyebrow: string
  src?: string | null
  title: string
  ratio?: "wide" | "tall"
  className?: string
}

export function MediaSlot({
  alt,
  detail,
  eyebrow,
  src,
  title,
  ratio = "wide",
  className,
}: MediaSlotProps) {
  return (
    <figure className={cn("media-slot", `media-slot--${ratio}`, className)}>
      <div className="media-slot__surface">
        {src ? (
          <Image
            alt={alt}
            className="media-slot__image"
            fill
            sizes="(max-width: 52rem) 100vw, 55vw"
            src={src}
          />
        ) : (
          <div className="media-slot__placeholder">
            <ImageIcon aria-hidden="true" />
            <span className="media-slot__eyebrow">{eyebrow}</span>
            <strong>{title}</strong>
            <p>{detail}</p>
          </div>
        )}
      </div>
      <figcaption>{src ? alt : "Real product asset slot"}</figcaption>
    </figure>
  )
}

export function ToolCard({ tool }: { tool: Tool }) {
  const Icon = toolIcons[tool.icon]
  const isFeatured = tool.slug === "movie-recap"

  return (
    <Link
      href={`/tools/${tool.slug}`}
      className={cn("tool-card", isFeatured && "tool-card--featured")}
    >
      <div className="tool-card__icon" aria-hidden="true">
        <Icon />
      </div>
      <div>
        <div className="tool-card__meta">
          <span className="tool-card__name">{tool.name}</span>
          <span className="tool-card__badge">{tool.access}</span>
          {tool.availability === "coming-soon" ? (
            <span className="tool-card__badge tool-card__badge--coming-soon">
              မကြာမီ
            </span>
          ) : null}
        </div>
        <h3>{tool.label}</h3>
        <p>{tool.description}</p>
      </div>
      <span className="tool-card__arrow" aria-hidden="true">
        <ArrowUpRight />
      </span>
    </Link>
  )
}

export function LicenseCard({ offer }: { offer: LicenseOffer }) {
  const isActive = offer.tier === activeLicenseTier
  const href = getLicenseCtaHref()

  return (
    <article
      className={cn("license-card", isActive && "license-card--active")}
    >
      <div className="license-card__topline">
        <span className="license-card__name">{offer.name}</span>
        {isActive ? (
          <span className="license-card__badge">{regularPreOrderViaSupport ? "Pre-order" : "အခု ဝယ်နိုင်ပါတယ်"}</span>
        ) : offer.tier === "founding" && foundingSoldOut ? (
          <span className="license-card__badge">Sold Out</span>
        ) : null}
      </div>
      <p className="license-card__price">
        {offer.price}
        <span>MMK</span>
      </p>
      <p className="license-card__terms">{offer.terms}</p>
      {isActive ? (
        <ActionLink
          analyticsLocation="pricing_license"
          className="license-card__cta"
          external={href.startsWith("http")}
          href={href}
        >
          {licenseCtaLabel}
          <ArrowRight aria-hidden="true" />
        </ActionLink>
      ) : null}
    </article>
  )
}

export function CheckList({ items }: { items: readonly string[] }) {
  return (
    <ul className="check-list">
      {items.map((item) => (
        <li key={item}>
          <Check aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export function FAQList({ items }: { items: FAQItem[] }) {
  return (
    <div className="faq-list">
      {items.map((item, index) => (
        <details className="faq-item" key={item.question} open={index === 0}>
          <summary>
            <span>{item.question}</span>
            <span className="faq-item__marker" aria-hidden="true" />
          </summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  )
}

export function SupportIcon({ channel }: { channel: SupportChannel }) {
  const Icon = channel === "messenger" ? MessageCircle : Send
  return <Icon aria-hidden="true" />
}
