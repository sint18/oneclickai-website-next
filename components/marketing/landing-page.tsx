import {
  ArrowRight,
  AudioLines,
  BadgeCheck,
  Film,
  FolderDown,
  HardDrive,
  InfinityIcon,
  Layers,
  RotateCcw,
  ShieldCheck,
} from "lucide-react"
import Image from "next/image"
import type { CSSProperties } from "react"

import { CopyAppLink } from "@/components/marketing/copy-app-link"
import {
  FoundingCountdown,
  ReleaseDate,
} from "@/components/marketing/founding-counter"
import { HeroWorkspace } from "@/components/marketing/hero-workspace"
import {
  ActionLink,
  FAQList,
  SectionHeading,
  SupportIcon,
  SupportLink,
  ToolCard,
} from "@/components/marketing/marketing-ui"
import { SiteFooter } from "@/components/marketing/site-footer"
import { SiteHeader } from "@/components/marketing/site-header"
import {
  activeLicenseOffer,
  activeLicenseTier,
  desktopBenefits,
  desktopPlatformsNote,
  desktopReleaseAt,
  desktopReleaseLabel,
  desktopDeliveryLabel,
  foundingSoldOut,
  foundingSeatLimit,
  foundingSeatsTaken,
  desktopSteps,
  faqs,
  getLicenseCtaHref,
  howToBuySteps,
  licenseCtaLabel,
  licensePurchaseInstructions,
  licenseOffers,
  regularPreOrderViaSupport,
  siteConfig,
  tools,
} from "@/lib/site-content"

const benefitIcons = [InfinityIcon, ShieldCheck, HardDrive, Layers, RotateCcw]
const stepIcons = [Film, AudioLines, FolderDown]

const proofItems = [
  {
    label: "၅ ရက်အတွင်း",
    detail:
      "Page ဖွင့်ပြီး web app ရဲ့ Movie Recap နဲ့ content စတင်တင်ကာ monetization ရခဲ့တယ်လို့ Aung Khant Kyaw က မျှဝေထားပါတယ်။",
  },
  {
    label: "16 posts",
    detail: "ဒီအကို လာပြောတဲ့အချိန်မှာ Page မှာ 16 posts တင်ထားပြီးဖြစ်ပါတယ်။",
  },
  {
    label: "1.2M views",
    detail: "7-day dashboard မှာ 1.2M views ကို မြင်ရပါတယ်။",
  },
  {
    label: "4,759 followers",
    detail: "7-day dashboard မှာ net followers 4,759 ရှိထားတာကို မြင်ရပါတယ်။",
  },
]

function StructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: siteConfig.company,
        url: siteConfig.siteUrl,
        logo: `${siteConfig.siteUrl}/logo.svg`,
      },
      {
        "@type": "SoftwareApplication",
        name: "One Click AI Desktop",
        applicationCategory: "MultimediaApplication",
        operatingSystem: "macOS, Windows",
        description: siteConfig.description,
        offers: {
          "@type": "Offer",
          name: activeLicenseOffer.name,
          price: String(activeLicenseOffer.priceValue),
          priceCurrency: "MMK",
          availability: "https://schema.org/InStock",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  }

  return (
    <script
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      type="application/ld+json"
    />
  )
}

function SeatMeter() {
  const seatsLeft = Math.max(foundingSeatLimit - foundingSeatsTaken, 0)
  const seats = Array.from({ length: foundingSeatLimit }, (_, index) => index < foundingSeatsTaken)

  return (
    <>
      <span
        className="seat-meter"
        aria-hidden="true"
        style={{ "--seat-count": foundingSeatLimit } as CSSProperties}
      >
        {seats.map((taken, index) => (
          <i className={taken ? "is-taken" : undefined} key={index} />
        ))}
      </span>
      <span>
        <strong>{seatsLeft}</strong> / {foundingSeatLimit} နေရာ ကျန်ပါတယ်
      </span>
    </>
  )
}

function FoundingOffer() {
  if (foundingSoldOut && regularPreOrderViaSupport) {
    const href = getLicenseCtaHref()
    return (
      <section className="site-shell offer-strip" aria-labelledby="offer-title">
        <div className="offer-strip__price">
          <h2 id="offer-title">Founding License Sold Out</h2>
          <p className="offer-strip__amount">{licenseOffers.regular.price}<span>MMK</span></p>
          <p className="offer-strip__regular">Regular License Pre-order</p>
        </div>
        <ul className="offer-strip__terms">
          <li>Founding License နေရာ ၂၀ လုံး ပြည့်သွားပါပြီ။</li>
          <li>Key နဲ့ installer ကို {desktopDeliveryLabel} မှာ account ထဲ ရပါမယ်။</li>
        </ul>
        <ActionLink analyticsLocation="home_offer" external={href.startsWith("http")} href={href}>
          {licenseCtaLabel}
          <ArrowRight aria-hidden="true" />
        </ActionLink>
      </section>
    )
  }

  if (activeLicenseTier !== "founding") {
    return null
  }

  const href = getLicenseCtaHref()

  return (
    <section className="site-shell offer-strip" aria-labelledby="offer-title">
      <div className="offer-strip__price">
        <h2 id="offer-title">{licenseOffers.founding.name}</h2>
        <p className="offer-strip__amount">
          {licenseOffers.founding.price}
          <span>MMK</span>
        </p>
        <p className="offer-strip__regular">
          ပုံမှန်ဈေး <del>{licenseOffers.regular.price} MMK</del>
        </p>
        {desktopReleaseAt ? (
          <p className="offer-strip__release">
            Release date{" "}
            <ReleaseDate
              fallbackLabel={desktopReleaseLabel}
              releaseAt={desktopReleaseAt}
            />
          </p>
        ) : null}
      </div>
      <ul className="offer-strip__terms">
        <li className="offer-strip__seats">
          <SeatMeter />
        </li>
        <li>
          {desktopReleaseAt ? (
            <FoundingCountdown releaseAt={desktopReleaseAt} />
          ) : (
            "Release date မတိုင်ခင်အထိသာ"
          )}
        </li>
        <li>တစ်ခါဝယ်ရုံ၊ major version update အားလုံး ပါဝင်</li>
      </ul>
      <ActionLink
        analyticsLocation="home_offer"
        external={href.startsWith("http")}
        href={href}
      >
        {licenseCtaLabel}
        <ArrowRight aria-hidden="true" />
      </ActionLink>
    </section>
  )
}

export function LandingPage() {
  const licenseHref = getLicenseCtaHref()

  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <section className="hero-section hero-section--compact">
          <div className="hero-section__stage">
            <div className="site-shell hero-section__inner">
              <div className="hero-copy">
                <h1>ကိုယ့်ကွန်ပျူတာပေါ်မှာတင် မြန်မာအသံနဲ့ Movie Recap ထုတ်ပါ။</h1>
                <p className="hero-copy__description">
                  ရုပ်ရှင်ဖိုင် ထည့်လိုက်ရုံနဲ့ မြန်မာ narration၊ အသံ၊
                  စာတန်းထိုးပါတဲ့ recap video ရပါမယ်။ Credit မကုန်၊ လစဉ်ကြေး
                  မရှိ၊ ရုပ်ရှင်ကို ဘယ်ကိုမှ upload မတင်ရပါ။
                </p>
                <div className="hero-actions">
                  <ActionLink
                    analyticsLocation="hero_start"
                    external={licenseHref.startsWith("http")}
                    href={licenseHref}
                  >
                    {licenseCtaLabel} · {activeLicenseOffer.price} MMK
                    <ArrowRight aria-hidden="true" />
                  </ActionLink>
                  <ActionLink href="/desktop" variant="secondary">
                    Desktop App အကြောင်း ကြည့်ရန်
                  </ActionLink>
                </div>
                <div className="hero-note">
                  <BadgeCheck aria-hidden="true" />
                  <span>{desktopPlatformsNote}</span>
                </div>
              </div>
              <HeroWorkspace />
            </div>
          </div>
        </section>

        <FoundingOffer />

        <div
          className="site-shell trust-strip"
          aria-label="Real creator result"
        >
          <div className="trust-strip__intro">
            <strong>
              One Click AI web app ရဲ့ Movie Recap နဲ့ ၅ ရက်အတွင်း
              monetization ရခဲ့တဲ့ creator
            </strong>
            <p className="trust-strip__method">
              Desktop App က ဒီ Movie Recap method အတိုင်းပဲ ကိုယ့်စက်ပေါ်မှာ run
              ပါတယ်။
            </p>
          </div>
          <div
            className="trust-strip__evidence"
            aria-label="Customer result screenshots"
          >
            <Image
              alt="Aung Khant Kyaw's Facebook page with 5.6K followers and 16 posts"
              height={600}
              src="/images/customer-results/aung-khant-kyaw-page.webp"
              width={360}
            />
            <Image
              alt="Aung Khant Kyaw's Facebook analytics dashboard showing 1.2M views and 4,759 net followers"
              height={600}
              src="/images/customer-results/aung-khant-kyaw-analytics.webp"
              width={360}
            />
          </div>
          <div className="trust-strip__items">
            {proofItems.map((item, index) => (
              <div className="trust-strip__item" key={item.label}>
                <span className="trust-strip__index">0{index + 1}</span>
                <strong>{item.label}</strong>
                <small>{item.detail}</small>
              </div>
            ))}
          </div>
          <p className="trust-strip__disclaimer">
            Aung Khant Kyaw ရဲ့ individual result ပါ။ Result က source, content
            quality, audience နဲ့ platform rules ပေါ်မူတည်နိုင်ပါတယ်။
          </p>
        </div>

        <section className="section section--wash" id="product">
          <div className="site-shell product-overview" id="how-it-works">
            <div>
              <SectionHeading
                title="သင့်ကွန်ပျူတာပေါ်မှာတင် စိတ်ချလက်ချ Recap ဖန်တီးပါ"
                description="Voice tool၊ editor နဲ့ subtitle tool တွေကို သီးခြားပြောင်းသုံးစရာ မလိုဘဲ app တစ်ခုတည်းမှာ ပြီးပါတယ်။"
              />
              <ul className="product-benefits">
                {desktopBenefits.map((benefit, index) => {
                  const Icon = benefitIcons[index] ?? BadgeCheck
                  return (
                    <li key={benefit.title}>
                      <span className="product-benefits__icon">
                        <Icon aria-hidden="true" />
                      </span>
                      <div>
                        <h3>{benefit.title}</h3>
                        <p>{benefit.description}</p>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>
            <div className="product-window">
              <div className="product-window__bar">
                <span className="product-window__dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <h3 className="product-window__title" id="product-steps-title">
                  ရုပ်ရှင်ကနေ Recap အထိ အဆင့် ၃ ဆင့်
                </h3>
              </div>
              <ol
                aria-labelledby="product-steps-title"
                className="product-window__steps"
              >
                {desktopSteps.map((step, index) => {
                  const Icon = stepIcons[index] ?? BadgeCheck
                  return (
                    <li key={step.title}>
                      <span className="product-window__step-icon">
                        <Icon aria-hidden="true" />
                      </span>
                      <div>
                        <span className="product-window__step-number">
                          0{index + 1}
                        </span>
                        <h4>{step.title}</h4>
                        <p>{step.description}</p>
                      </div>
                    </li>
                  )
                })}
              </ol>
            </div>
          </div>
        </section>

        <section className="section" id="tools">
          <div className="site-shell">
            <SectionHeading
              title="Movie Recap နဲ့ စပါ။ နောက်ထပ် tool တွေ Desktop App ထဲ လာပါမယ်။"
              description="Desktop App မှာ Movie Recap နဲ့ Voice Cloning ပါပြီ။ ကျန်တဲ့ tool တွေ Desktop App ထဲ နောက်ပိုင်း လာပါမယ်။"
            />
            <div className="tool-grid">
              {tools.map((tool) => (
                <ToolCard key={tool.slug} tool={tool} />
              ))}
            </div>
          </div>
        </section>

        <section className="section section--wash" id="pricing">
          <div className="site-shell" id="reliability">
            <SectionHeading
              title="License ဝယ်ပြီး စတင်ရန်"
              description={licensePurchaseInstructions}
            />
            <ol className="how-to-buy-steps">
              {howToBuySteps.map((step) => (
                <li className="how-to-buy-step" key={step.number}>
                  <span className="how-to-buy-step__number">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
            <div className="how-to-buy-actions">
              <ActionLink
                analyticsLocation="how_to_buy_app"
                className="how-to-buy-actions__purchase"
                external
                href={licenseHref}
              >
                {licenseCtaLabel}
                <ArrowRight aria-hidden="true" />
              </ActionLink>
              <div className="how-to-buy-actions__support">
                <SupportLink
                  analyticsLocation="how_to_buy_support"
                  channel="messenger"
                  variant="secondary"
                >
                  <SupportIcon channel="messenger" />
                  Messenger
                </SupportLink>
                <SupportLink
                  analyticsLocation="how_to_buy_support"
                  channel="telegram"
                  variant="secondary"
                >
                  <SupportIcon channel="telegram" />
                  Telegram
                </SupportLink>
              </div>
              <div className="how-to-buy-actions__utility">
                <CopyAppLink variant="text" />
                <ActionLink href="/pricing" variant="text">
                  Founding နဲ့ Regular license ကြည့်ရန်
                  <ArrowRight aria-hidden="true" />
                </ActionLink>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="faq">
          <div className="site-shell faq-section">
            <SectionHeading
              title="မဝယ်ခင် သိထားသင့်တာတွေ"
              description="License၊ စက်နဲ့ output အကြောင်း ကြိုဖတ်ပါ။"
            />
            <FAQList items={faqs} />
          </div>
        </section>

        <section className="section policy-strip">
          <div className="site-shell policy-strip__inner">
            <div>
              <h2>ယုံကြည်စွာ အသုံးပြုဖို့ ဒါတွေကို သိထားပါ။</h2>
            </div>
            <div className="policy-grid">
              <div>
                <ShieldCheck aria-hidden="true" />
                <strong>Copyright</strong>
                <p>
                  Advanced AI နဲ့ source ကို transform လုပ်ပေးပေမယ့် copyright
                  claim နဲ့ platform enforcement ကို အာမခံမပေးပါ။
                </p>
              </div>
              <div>
                <BadgeCheck aria-hidden="true" />
                <strong>Monetization</strong>
                <p>
                  Views, followers, income နဲ့ monetization approval ကို
                  အာမခံမပေးပါ။
                </p>
              </div>
              <div>
                <HardDrive aria-hidden="true" />
                <strong>ကိုယ့်စက်ပေါ်မှာ run တယ်</strong>
                <p>
                  ပထမဆုံးဖွင့်ချိန်မှာ license key ထည့်ပြီး လိုအပ်တာတွေ တစ်ခါ
                  download လုပ်ပါမယ်။ ပြီးရင် အင်တာနက်မရှိလည်း recap
                  ထုတ်နိုင်ပါတယ်။
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <StructuredData />
      <SiteFooter />
    </>
  )
}
