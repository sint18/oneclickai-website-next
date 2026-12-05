import Image from "next/image"
import type { CSSProperties, ReactNode } from "react"
import {
  ArrowRight,
  Check,
  CloudOff,
  FileText,
  FileVideo,
  Folder,
  HardDrive,
  ImageIcon,
  Link2,
  ShieldCheck,
  Upload,
  Wifi,
} from "lucide-react"

import {
  ActionLink,
  CheckList,
  FAQList,
  LicenseCard,
} from "@/components/marketing/marketing-ui"
import { SiteFooter } from "@/components/marketing/site-footer"
import { SiteHeader } from "@/components/marketing/site-header"
import {
  accountSafetyCopy,
  type DesktopScreenshot,
  activeLicenseOffer,
  desktopBatchModes,
  desktopDemoLabel,
  desktopFinishPoints,
  desktopLocalData,
  desktopOnlineUses,
  desktopOutputFiles,
  desktopPickPoints,
  desktopRunningDemo,
  desktopRunningPoints,
  desktopSetupTabs,
  desktopSystemRequirements,
  faqs,
  getDesktopScreenshot,
  getLicenseCtaHref,
  licenseCtaLabel,
  licenseIncludes,
  licenseOffers,
  narrationStateLabels,
  siteConfig,
} from "@/lib/site-content"
import { cn } from "@/lib/utils"

function AppWindow({
  title,
  children,
  className,
}: {
  title: string
  children: ReactNode
  className?: string
}) {
  return (
    <div className={cn("app-window", className)}>
      <div className="app-window__bar">
        <span className="app-window__lights" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="app-window__title">{title}</span>
      </div>
      <div className="app-window__body">{children}</div>
    </div>
  )
}

function ScreenshotSlot({ slug }: { slug: DesktopScreenshot["slug"] }) {
  const shot = getDesktopScreenshot(slug)

  if (!shot) {
    return null
  }

  if (shot.src) {
    return (
      <Image
        alt={shot.alt}
        className="screenshot-slot__image"
        height={900}
        sizes="(max-width: 52rem) 100vw, 60vw"
        src={shot.src}
        width={1440}
      />
    )
  }

  return (
    <div className="screenshot-slot" role="img" aria-label={shot.alt}>
      <ImageIcon aria-hidden="true" />
      <span>{shot.label}</span>
      <small>App screenshot</small>
    </div>
  )
}

function FileChip({
  name,
  kind,
  index,
}: {
  name: string
  kind: "mp4" | "srt"
  index: number
}) {
  const Icon = kind === "mp4" ? FileVideo : FileText

  return (
    <li
      className={cn("file-chip", `file-chip--${kind}`)}
      style={{ "--file-index": index } as CSSProperties}
    >
      <Icon aria-hidden="true" />
      <span className="file-chip__name">{name}</span>
      <span className="file-chip__ext">.{kind}</span>
    </li>
  )
}

function LicenseCta() {
  const href = getLicenseCtaHref()

  return (
    <ActionLink
      analyticsLocation="desktop_hero"
      className="desktop-cta"
      external={href.startsWith("http")}
      href={href}
    >
      {licenseCtaLabel}
      <span className="desktop-cta__price">{activeLicenseOffer.price} MMK</span>
      <ArrowRight aria-hidden="true" />
    </ActionLink>
  )
}

function SectionIntro({
  id,
  title,
  description,
}: {
  id: string
  title: string
  description?: string
}) {
  return (
    <div className="desktop-section__intro">
      <h2 id={id}>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  )
}

function Hero() {
  const heroFiles = desktopOutputFiles.slice(0, 2)

  return (
    <section className="desktop-hero" aria-labelledby="desktop-title">
      <div className="site-shell desktop-hero__inner">
        <div className="desktop-hero__copy">
          <h1 id="desktop-title">
            One Click AI <span>Desktop</span>
          </h1>
          <p className="desktop-hero__lede">
            Movie Recap ကို ကိုယ့် Mac သို့မဟုတ် Windows ပေါ်မှာ run ပါ။
            ရုပ်ရှင်ထည့်၊ အသံရွေး၊ မြန်မာ narration နဲ့ စာတန်းထိုးပါတဲ့ recap
            ကို ယူပါ။
          </p>
          <div className="desktop-hero__actions">
            <LicenseCta />
            <ActionLink href="#requirements" variant="secondary">
              System requirements ကြည့်ရန်
            </ActionLink>
          </div>
          <p className="desktop-hero__seats">{activeLicenseOffer.terms}</p>
        </div>
        <div className="desktop-hero__stage">
          <AppWindow className="desktop-hero__window" title="One Click AI">
            <ScreenshotSlot slug="running" />
          </AppWindow>
          <ul className="desktop-hero__files" aria-label="Exported files">
            {heroFiles.map((file, index) => (
              <FileChip
                index={index}
                key={`${file.name}.${file.kind}`}
                kind={file.kind}
                name={file.name}
              />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function PickFilm() {
  return (
    <section className="desktop-section" aria-labelledby="pick-title">
      <div className="site-shell desktop-split">
        <div>
          <SectionIntro
            id="pick-title"
            title="ဖိုင်ဖြစ်ဖြစ်၊ link ဖြစ်ဖြစ်"
          />
          <CheckList items={desktopPickPoints} />
        </div>
        <AppWindow className="pick-window" title="ရုပ်ရှင်အသစ်">
          <div className="pick-window__drop">
            <Upload aria-hidden="true" />
            <strong>ရုပ်ရှင်ဖိုင်ကို ဒီမှာ ဆွဲထည့်ပါ</strong>
            <span>MP4 · MKV · MOV</span>
          </div>
          <div className="pick-window__link">
            <Link2 aria-hidden="true" />
            <span className="pick-window__url">youtube.com/watch?v=…</span>
          </div>
          <div className="pick-window__progress" aria-hidden="true">
            <span className="pick-window__bar">
              <i />
            </span>
            <span>1.4 GB · 62% · ကျန်ချိန် ၂ မိနစ်</span>
          </div>
          <p className="demo-label">{desktopDemoLabel}</p>
        </AppWindow>
      </div>
    </section>
  )
}

function SetUp() {
  return (
    <section
      className="desktop-section desktop-section--wash"
      aria-labelledby="setup-title"
    >
      <div className="site-shell">
        <SectionIntro
          id="setup-title"
          title="ထွက်မယ့်ပုံကို အရင်မြင်ရပါတယ်"
          description="Recap တစ်ပုဒ်ချင်းစီအတွက် setting ရွေးပါ။ Batch ထဲမှာ ကားအားလုံးကို setting တစ်ခုတည်း ပေးမလား၊ ကားတစ်ကားချင်း သီးသန့်ပေးမလား ရွေးနိုင်ပါတယ်။"
        />
        <div className="setup-layout">
          <AppWindow className="setup-layout__window" title="Recap setting">
            <ScreenshotSlot slug="setup" />
          </AppWindow>
          <dl className="setup-tabs">
            {desktopSetupTabs.map((tab) => (
              <div key={tab.name}>
                <dt>{tab.name}</dt>
                <dd>{tab.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

function Running() {
  return (
    <section className="desktop-section" aria-labelledby="running-title">
      <div className="site-shell desktop-split desktop-split--reverse">
        <div>
          <SectionIntro
            id="running-title"
            title="Recap ထွက်လာတာကို စာကြောင်းချင်း ကြည့်ပါ"
          />
          <CheckList items={desktopRunningPoints} />
        </div>
        <AppWindow className="running-window" title={desktopRunningDemo.film}>
          <div className="running-window__status">
            <span>{desktopRunningDemo.step}</span>
            <span>{desktopRunningDemo.timeLeft}</span>
          </div>
          <p className="running-window__dialogue" lang="en">
            {desktopRunningDemo.dialogue}
          </p>
          <ol className="running-window__lines">
            {desktopRunningDemo.narration.map((line) => (
              <li
                className={`narration-line narration-line--${line.state}`}
                key={line.text}
              >
                <span>{line.text}</span>
                <small>{narrationStateLabels[line.state]}</small>
              </li>
            ))}
          </ol>
          <p className="demo-label">{desktopDemoLabel}</p>
        </AppWindow>
      </div>
    </section>
  )
}

function Batches() {
  return (
    <section
      className="desktop-section desktop-section--wash"
      aria-labelledby="batch-title"
    >
      <div className="site-shell">
        <SectionIntro
          id="batch-title"
          title="ကားတွေကို တစ်ခါတည်း ထည့်ပါ"
          description="App ပိတ်သွားရင်၊ crash ဖြစ်ရင်လည်း batch က ရပ်ခဲ့တဲ့နေရာကနေ ဆက်သွားပါတယ်။"
        />
        <div className="batch-layout">
          <div className="batch-modes">
            {desktopBatchModes.map((mode) => (
              <article className="batch-mode" key={mode.name}>
                <h3>{mode.name}</h3>
                <p>{mode.description}</p>
              </article>
            ))}
          </div>
          <AppWindow className="batch-layout__window" title="Batch">
            <ScreenshotSlot slug="batch" />
          </AppWindow>
        </div>
      </div>
    </section>
  )
}

function OutputFolder() {
  return (
    <section className="desktop-section" aria-labelledby="folder-title">
      <div className="site-shell desktop-split">
        <div>
          <SectionIntro
            id="folder-title"
            title="ပြီးသွားတဲ့ recap ကိုလည်း ပြင်လို့ရပါတယ်"
          />
          <CheckList items={desktopFinishPoints} />
        </div>
        <AppWindow className="folder-window" title="Movies › One Click AI">
          <div className="folder-window__path">
            <Folder aria-hidden="true" />
            <span>One Click AI</span>
            <span className="folder-window__count">
              {desktopOutputFiles.length} items
            </span>
          </div>
          <ul className="folder-window__files">
            {desktopOutputFiles.map((file, index) => (
              <FileChip
                index={index}
                key={`${file.name}.${file.kind}`}
                kind={file.kind}
                name={file.name}
              />
            ))}
          </ul>
          <p className="demo-label">{desktopDemoLabel}</p>
        </AppWindow>
      </div>
    </section>
  )
}

function Privacy() {
  return (
    <section
      className="desktop-section desktop-section--wash"
      aria-labelledby="privacy-title"
    >
      <div className="site-shell">
        <SectionIntro
          id="privacy-title"
          title="ရုပ်ရှင်က ကိုယ့်စက်ထဲကနေ မထွက်ပါ"
          description="ရုပ်ရှင်၊ transcript၊ narration အားလုံး ကိုယ့်စက်ပေါ်မှာပဲ run ပါတယ်။"
        />
        <div className="privacy-split">
          <div className="privacy-split__side privacy-split__side--local">
            <h3>
              <HardDrive aria-hidden="true" />
              ကိုယ့်စက်ထဲမှာပဲ
            </h3>
            <ul>
              {desktopLocalData.map((item) => (
                <li key={item}>
                  <CloudOff aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="privacy-split__line" aria-hidden="true" />
          <div className="privacy-split__side privacy-split__side--online">
            <h3>
              <Wifi aria-hidden="true" />
              အင်တာနက်သုံးတာ ဒီအချိန်တွေမှာပဲ
            </h3>
            <ul>
              {desktopOnlineUses.map((item) => (
                <li key={item}>
                  <Check aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="privacy-accounts">
          <ShieldCheck aria-hidden="true" />
          <div>
            <h3>{accountSafetyCopy.title}</h3>
            <p>{accountSafetyCopy.body}</p>
          </div>
        </div>
        <p className="privacy-note">
          Support လိုရင် “Save a report for support…” က log file ကို
          ကိုယ့်စက်ထဲ သိမ်းပေးပါတယ်။ ကိုယ်တိုင် ပို့မှသာ ကျွန်တော်တို့ဆီ
          ရောက်ပါတယ်။
        </p>
      </div>
    </section>
  )
}

function License() {
  return (
    <section className="desktop-section" aria-labelledby="license-title">
      <div className="site-shell">
        <SectionIntro
          id="license-title"
          title="တစ်ခါဝယ်ရုံ။ လစဉ်ကြေး မရှိပါ။"
        />
        <div className="license-layout">
          <div className="license-grid">
            {Object.values(licenseOffers).map((offer) => (
              <LicenseCard key={offer.tier} offer={offer} />
            ))}
          </div>
          <div className="license-includes">
            <h3>License တိုင်းမှာ ပါဝင်တာ</h3>
            <CheckList items={licenseIncludes} />
          </div>
        </div>
      </div>
    </section>
  )
}

function Requirements() {
  return (
    <section
      className="desktop-section desktop-section--wash"
      aria-labelledby="requirements-title"
      id="requirements"
    >
      <div className="site-shell">
        <SectionIntro
          id="requirements-title"
          title="System requirements"
          description="App က ကိုယ့်စက်အလိုက် quality ကို ရွေးပြီး ကြာမယ့်အချိန်ကို ပြပါတယ်။ Memory များတဲ့စက်မှာ narration quality ပိုကောင်းပါတယ်။"
        />
        <div className="requirements-table">
          <table>
            <thead>
              <tr>
                <th scope="col">
                  <span className="sr-only">Requirement</span>
                </th>
                <th scope="col">Mac</th>
                <th scope="col">Windows</th>
              </tr>
            </thead>
            <tbody>
              {desktopSystemRequirements.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  <td className={cn(!row.mac && "requirements-table__pending")}>
                    {row.mac}
                  </td>
                  <td
                    className={cn(
                      !row.windows && "requirements-table__pending"
                    )}
                  >
                    {row.windows}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

function DesktopFaq() {
  return (
    <section className="desktop-section" aria-labelledby="desktop-faq-title">
      <div className="site-shell faq-section">
        <SectionIntro id="desktop-faq-title" title="မဝယ်ခင် သိထားသင့်တာတွေ" />
        <FAQList items={faqs} />
      </div>
    </section>
  )
}

function StructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "One Click AI Desktop",
    applicationCategory: "MultimediaApplication",
    operatingSystem: "macOS, Windows",
    url: `${siteConfig.siteUrl}/desktop`,
    offers: {
      "@type": "Offer",
      name: activeLicenseOffer.name,
      price: String(activeLicenseOffer.priceValue),
      priceCurrency: "MMK",
    },
  }

  return (
    <script
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      type="application/ld+json"
    />
  )
}

export function DesktopPage() {
  return (
    <>
      <SiteHeader />
      <main className="desktop-page" id="main-content" tabIndex={-1}>
        <Hero />
        <PickFilm />
        <SetUp />
        <Running />
        <Batches />
        <OutputFolder />
        <Privacy />
        <License />
        <Requirements />
        <DesktopFaq />
      </main>
      <StructuredData />
      <SiteFooter />
    </>
  )
}
