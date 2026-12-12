import { z } from "zod"

export type SupportChannel = "messenger" | "telegram"

export const toolSlugSchema = z.enum([
  "movie-recap",
  "thumbnail-generator",
  "video-splitter",
  "knowledge-video",
  "voice-library",
])

export type ToolSlug = z.infer<typeof toolSlugSchema>

export const toolAvailabilitySchema = z.enum(["available", "coming-soon"])
export type ToolAvailability = z.infer<typeof toolAvailabilitySchema>
export const toolAvailability = z
  .record(toolSlugSchema, toolAvailabilitySchema)
  .parse({
    "movie-recap": "available",
    "thumbnail-generator": "coming-soon",
    "video-splitter": "coming-soon",
    "knowledge-video": "coming-soon",
    "voice-library": "available",
  })

export const knowledgeVideoNotice = "Knowledge Video — Desktop App မှာ မကြာမီ။"

export const removedToolsNotice =
  "Hook Maker, Football Content Maker, One Click Shorts နဲ့ Dhamma Content ကို website မှာ ရရှိနိုင်တဲ့ tool အဖြစ် မထုတ်တော့ပါ။"

export const licenseTierSchema = z.enum(["founding", "regular"])
export type LicenseTier = z.infer<typeof licenseTierSchema>

const licenseOfferSchema = z.object({
  tier: licenseTierSchema,
  name: z.string().min(1),
  price: z.string().min(1),
  priceValue: z.number().int().positive(),
  terms: z.string().min(1),
})

export type LicenseOffer = z.infer<typeof licenseOfferSchema>

export const desktopReleaseAt: string | null = "2026-12-12T00:00:00Z"
export const desktopReleaseLabel = "12 Dec 2026"
export const desktopDeliveryLabel = "12 Dec 2026 · မနက် ၆:၃၀ (မြန်မာစံတော်ချိန်)"

export const licenseOffers = z
  .record(licenseTierSchema, licenseOfferSchema)
  .parse({
    founding: {
      tier: "founding",
      name: "Founding License",
      price: "250,000",
      priceValue: 250000,
      terms: "Founding batch · ပထမဆုံး creator ၂၀ ယောက်",
    },
    regular: {
      tier: "regular",
      name: "Regular License",
      price: "300,000",
      priceValue: 300000,
      terms: desktopReleaseAt ? `Pre-order · ${desktopDeliveryLabel} မှာ ရရှိပါမယ်` : "တစ်ခါဝယ်ရုံ · စက် ၂ လုံးအထိ",
    },
  })

export const activeLicenseTier: LicenseTier = "regular"

export const activeLicenseOffer = licenseOffers[activeLicenseTier]

export const foundingSeatLimit = 20

export const foundingSeatsTaken = 20
export const foundingSoldOut = foundingSeatsTaken >= foundingSeatLimit

// Route pre-order enquiries to Support until the signed-in payment amount is verified.
const regularCheckoutVerified = false
export const regularPreOrderViaSupport =
  activeLicenseOffer.tier === "regular" && desktopReleaseAt !== null && !regularCheckoutVerified

export const preOrderDeliveryNote =
  desktopReleaseAt
    ? ` Pre-order ဝယ်ထားရင် key နဲ့ installer ကို ${desktopDeliveryLabel} မှာ account ထဲ ရပါမယ်။`
    : ""

export const licenseMachineLimit = 2

export const licenseIncludes = [
  "Lifetime license — ဝယ်ထားတဲ့ major version ရဲ့ update အားလုံး အခမဲ့",
  "နောက် major version ကို လျှော့ဈေးနဲ့ upgrade လုပ်နိုင်ပါတယ်",
  `စက် ${licenseMachineLimit} လုံးအထိ · App ထဲ ဒါမှမဟုတ် web account ကနေ စက်ပြောင်းနိုင်ပါတယ်`,
  "Credit မလို · Recap အရေအတွက် ကန့်သတ်ချက် မရှိ",
  "မကြာမီ: အသံ ၅၀ ခန့် — license ထဲမှာ အခမဲ့ပါဝင်ပါမယ်",
]

export const licenseCtaLabel = regularPreOrderViaSupport
  ? "Messenger မှာ Pre-order မှာရန်"
  : `${activeLicenseOffer.name} ယူရန်`

export const desktopPlatformsNote = `macOS နဲ့ Windows · တစ်ခါဝယ်ရုံ · စက် ${licenseMachineLimit} လုံးအထိ`

export const guideSlugSchema = z.enum(["getting-started", "choose-a-source"])

export type GuideSlug = z.infer<typeof guideSlugSchema>

export type ToolIcon = "film" | "image" | "scissors" | "sparkles"

export type Tool = {
  availability: ToolAvailability
  slug: ToolSlug
  name: string
  label: string
  description: string
  access: string
  purpose: string
  audience: string
  sourceGuidance: string[]
  outputs: string[]
  workflow: string[]
  relatedGuideSlugs: GuideSlug[]
  icon: ToolIcon
  accent: "teal" | "ink" | "sand"
}

export type GuideSection = {
  title: string
  paragraphs: string[]
  bullets?: string[]
}

export type GuideArticle = {
  slug: GuideSlug
  eyebrow: string
  title: string
  description: string
  intro: string
  sections: GuideSection[]
  relatedToolSlugs: ToolSlug[]
  videoResourceSlugs?: string[]
}

export type VideoResource = {
  slug: string
  toolSlug: ToolSlug
  title: string
  description: string
  type: "walkthrough" | "quality-guide"
  href?: string
  linkLabel?: string
  status: "available" | "coming-soon"
}

export type ExampleItem = {
  slug: string
  toolSlug: ToolSlug
  title: string
  sourceLabel: string
  outputLabel: string
  caption: string
  alt: string
  imageSrc: string | null
}

export type FAQItem = {
  question: string
  answer: string
}

export type CreatorTestimonial = {
  name: string
  quote: string
}

export type CreatorChannel = {
  href: string
  label: string
}

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"

export const siteConfig = {
  name: "One Click AI",
  company: "AI Code Lab",
  description:
    "Mac နဲ့ Windows အတွက် မြန်မာအသံ Movie Recap app။ Credit မကုန်၊ လစဉ်ကြေး မရှိ။",
  siteUrl,
  appUrl: "https://app.oneclickai.studio",
  support: {
    messenger:
      process.env.NEXT_PUBLIC_MESSENGER_URL ?? "https://m.me/AICodeLab",
    telegram:
      process.env.NEXT_PUBLIC_TELEGRAM_URL ?? "https://t.me/aicodelabmm",
  },
  social: [
    { label: "TikTok", href: "https://www.tiktok.com/@aicode.lab" },
    { label: "YouTube", href: "https://www.youtube.com/@AICodeLabMM" },
    { label: "Facebook", href: "https://www.facebook.com/AICodeLab/" },
  ],
} as const

export const navigation = [
  { label: "Product", href: "/#product" },
  { label: "Desktop App", href: "/desktop" },
  { label: "Tools", href: "/tools" },
  { label: "Guide", href: "/guide" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/#faq" },
] as const

export const tools: Tool[] = [
  {
    slug: "movie-recap",
    availability: toolAvailability["movie-recap"],
    name: "Movie Recap",
    label: "Movie Recap Generator",
    description:
      "ရုပ်ရှင်ဖိုင် ထည့်ပြီး မြန်မာ narration၊ အသံ၊ စာတန်းထိုးနဲ့ SRT ပါတဲ့ recap ကို ကိုယ့်စက်ပေါ်မှာ ထုတ်ပါ။",
    access: "Desktop App",
    purpose:
      "ရုပ်ရှင်တစ်ကားကို မြန်မာ သို့မဟုတ် English narration နဲ့ ပြန်ပြောတဲ့ recap video အဖြစ် ကိုယ့် Mac သို့မဟုတ် Windows ပေါ်မှာ ပြောင်းပေးပါတယ်။",
    audience:
      "Movie recap ကို ပုံမှန်တင်ပြီး credit မကုန်ဘဲ ကားအများကြီး ထုတ်ချင်တဲ့ creator တွေအတွက်ပါ။",
    sourceGuidance: [
      "ရုပ်ရှင်ဖိုင်ကို ဆွဲထည့်ပါ၊ ဒါမှမဟုတ် link ကို paste လုပ်ပါ။",
      "ဘာသာမရွေးပါ။ တရုတ်နဲ့ အင်္ဂလိပ် ရုပ်ရှင်တွေကို အဓိကထားပါတယ်။",
      "ကားအများကြီးကို batch အနေနဲ့ တစ်ခါတည်း ထည့်နိုင်ပါတယ်။",
    ],
    outputs: [
      "မြန်မာ သို့မဟုတ် English narration",
      "Narrator အသံ ၄ မျိုး: Shoon, Thazin, Ko Banyar, Htet Myat",
      "Burn-in စာတန်းထိုးနဲ့ ကိုယ်ပိုင် subtitle style",
      "Recap video နဲ့ SRT ဖိုင်ကို အလိုအလျောက် သိမ်းပေးပါတယ်",
    ],
    workflow: [
      "ရုပ်ရှင်ဖိုင် ထည့်ပါ၊ ဒါမှမဟုတ် link paste လုပ်ပါ။",
      "Voice, subtitle style နဲ့ မူရင်း logo/စာတန်း ဖုံးမယ့်နေရာကို ရွေးပြီး preview မှာ စစ်ပါ။",
      "Recap ထုတ်ပြီး Movies/Videos ထဲက MP4 နဲ့ SRT ကို ယူပါ။",
    ],
    relatedGuideSlugs: ["getting-started", "choose-a-source"],
    icon: "film",
    accent: "teal",
  },
  {
    slug: "voice-library",
    availability: toolAvailability["voice-library"],
    name: "Voice Cloning",
    label: "Voice Cloning",
    description:
      "ကိုယ့်အသံကို clone လုပ်ပြီး Movie Recap narration မှာ သုံးပါ။",
    access: "Desktop App",
    purpose:
      "ကိုယ့်အသံကို clone လုပ်ပြီး recap တွေမှာ ကိုယ့်အသံနဲ့ပဲ narration ထုတ်နိုင်အောင် ကူညီပါတယ်။",
    audience:
      "ကိုယ့် channel မှာ ကိုယ့်အသံကို အမှတ်အသားအဖြစ် သုံးချင်တဲ့ creator တွေအတွက်ပါ။",
    sourceGuidance: [
      "ကိုယ်ပိုင်အသံ သို့မဟုတ် သုံးခွင့်ရှိတဲ့ အသံကိုသာ clone လုပ်ပါ။",
      "Publish မလုပ်ခင် voice output ကို နားထောင်စစ်ပါ။",
    ],
    outputs: [
      "Recap တွေမှာ ရွေးသုံးနိုင်တဲ့ cloned voice profile",
    ],
    workflow: [
      "Clone လုပ်မယ့် အသံကို ပြင်ဆင်ပါ။",
      "Voice profile အသစ် ဖန်တီးပါ။",
      "Recap setting ရဲ့ Voice tab မှာ ကိုယ့်အသံကို ရွေးပါ။",
    ],
    relatedGuideSlugs: ["getting-started"],
    icon: "sparkles",
    accent: "sand",
  },
  {
    slug: "thumbnail-generator",
    availability: toolAvailability["thumbnail-generator"],
    name: "Thumbnail",
    label: "Thumbnail Generator",
    description:
      "Video idea ကနေ horizontal သို့မဟုတ် vertical thumbnail ဖန်တီးမယ့် tool။ Desktop App မှာ မကြာမီ။",
    access: "Desktop App",
    purpose:
      "Video ရဲ့ subject, setting, action နဲ့ mood ကနေ thumbnail visual ဖန်တီးပေးမယ့် tool ဖြစ်ပါတယ်။",
    audience:
      "Thumbnail ကို အစကနေ design မလုပ်ဘဲ video idea ကနေ visual မြန်မြန်ရချင်တဲ့ creator တွေအတွက်ပါ။",
    sourceGuidance: [
      "Desktop App ထဲ နောက်ပိုင်း လာပါမယ်။",
      "Clicks, views သို့မဟုတ် viral result ကို အာမခံမပေးပါ။",
    ],
    outputs: ["Horizontal or vertical thumbnail"],
    workflow: [
      "Thumbnail လိုတဲ့ video idea ကို ပြင်ဆင်ပါ။",
      "Subject, setting, action, mood နဲ့ format ကို ရွေးပါ။",
      "Thumbnail ကို review လုပ်ပြီး လိုရင် ထပ်ထုတ်ပါ။",
    ],
    relatedGuideSlugs: ["getting-started"],
    icon: "image",
    accent: "sand",
  },
  {
    slug: "video-splitter",
    availability: toolAvailability["video-splitter"],
    name: "Video Splitter",
    label: "Video Splitter",
    description:
      "ပြီးစီးထားတဲ့ video ကို shorter clips တွေအဖြစ် ခွဲမယ့် tool။ Desktop App မှာ မကြာမီ။",
    access: "Desktop App",
    purpose:
      "ပြီးစီးထားတဲ့ video ကို original picture, layout, sound နဲ့ subtitles မပြောင်းဘဲ clips တွေအဖြစ် ခွဲပေးမယ့် tool ဖြစ်ပါတယ်။",
    audience:
      "Long video တစ်ခုကို Shorts, Reels သို့မဟုတ် social posts အတွက် clips ခွဲချင်တဲ့ creator တွေအတွက်ပါ။",
    sourceGuidance: [
      "Desktop App ထဲ နောက်ပိုင်း လာပါမယ်။",
      "ပြီးစီးထားတဲ့ video file ကို အသုံးပြုပါ။",
    ],
    outputs: ["Shorter clips", "Original picture, layout, sound နဲ့ subtitle မပြောင်းပါ"],
    workflow: [
      "ပြီးစီးထားတဲ့ video ကို ထည့်ပါ။",
      "Clip length ကို ရွေးပါ။",
      "Clips တွေကို ခွဲထုတ်ပါ။",
    ],
    relatedGuideSlugs: ["getting-started"],
    icon: "scissors",
    accent: "teal",
  },
  {
    slug: "knowledge-video",
    availability: toolAvailability["knowledge-video"],
    name: "Knowledge Video",
    label: "Knowledge Video",
    description: knowledgeVideoNotice,
    access: "Desktop App",
    purpose:
      "Knowledge-sharing video ဖန်တီးဖို့ စီစဉ်ထားတဲ့ workflow ဖြစ်ပါတယ်။ လက်ရှိ မရရှိသေးပါ။",
    audience:
      "Knowledge-style content ကို ပြင်ဆင်ချင်တဲ့ creator တွေအတွက်ပါ။",
    sourceGuidance: [
      "Source rights နဲ့ အသုံးပြုခွင့်ကို ကိုယ်တိုင်စစ်ပါ။",
      "Source facts နဲ့ final output ကို publish မလုပ်ခင် ကိုယ်တိုင် review လုပ်ပါ။",
    ],
    outputs: [
      "Knowledge-style video output",
      "ဖန်တီးပြီးနောက် facts နဲ့ rights ကို ပြန်စစ်ရမယ့် output",
    ],
    workflow: [
      "Content အတွက် source context ကို ပြင်ဆင်ထားပါ။",
      "Workflow ရရှိချိန်မှာ အသုံးပြုနည်းကို ဖော်ပြပေးပါမယ်။",
      "Source facts နဲ့ rights ကို ကိုယ်တိုင်စစ်ရန် လိုအပ်ပါမယ်။",
    ],
    relatedGuideSlugs: ["getting-started"],
    icon: "sparkles",
    accent: "ink",
  },
]

export const accountSafetyCopy = {
  title: "ChatGPT နဲ့ Gemini အကောင့်တွေ မလိုပါ။ သင့်အကောင့်တွေကို လုံးဝမထိပါ။",
  body: "Script ရေးတာကအစ အားလုံးကို App ထဲမှာတင် ကိုယ့်ကွန်ပျူတာထဲမှာပဲ အလုပ်လုပ်ပါတယ်။ သင့်ရဲ့ ChatGPT၊ Gemini ဒါမှမဟုတ် Google အကောင့်တွေကို Login ဝင်ခိုင်းတာ၊ ဝင်ရောက်ထိန်းချုပ်တာမျိုး လုံးဝမလုပ်ပါဘူး။ ဒါကြောင့် အကောင့်အပိတ်ခံရမှာ (Account Ban) စိတ်ပူစရာ မလိုပါဘူး။",
  question: "ChatGPT ဒါမှမဟုတ် Gemini အကောင့် ရှိဖို့လိုလား။",
} as const

export const faqs: FAQItem[] = [
  {
    question: "Desktop App ဝယ်ပြီး ဘယ်လိုစတင်ရမလဲ?",
    answer:
      regularPreOrderViaSupport
        ? `Regular License ကို ${licenseOffers.regular.price} MMK နဲ့ Pre-order မှာဖို့ Messenger မှာ “Desktop” လို့ ပို့ပါ။ ငွေမလွှဲခင် Support နဲ့ အတည်ပြုပါ။${preOrderDeliveryNote}`
        : `app.oneclickai.studio မှာ Gmail နဲ့ account ဖွင့်ပြီး Desktop License ကို KBZPay နဲ့ ဝယ်ပါ။ Support က approve လုပ်ပြီးရင် license key နဲ့ Mac/Windows installer ကို account ထဲမှာ ရပါမယ်။${preOrderDeliveryNote}`,
  },
  {
    question: "Web app plan နဲ့ ဘာကွာလဲ?",
    answer:
      "Desktop App က Movie Recap ကို ကိုယ့်စက်ပေါ်မှာ run ပါတယ်။ Credit မကုန်၊ လစဉ်ကြေး မရှိ၊ ရုပ်ရှင်ကို upload မတင်ရပါ။ VIP နဲ့ VVIP plan အသစ်တွေကို မရောင်းတော့ပါ။ လက်ရှိ plan အကြောင်း မေးချင်ရင် Messenger သို့မဟုတ် Telegram support ကို ဆက်သွယ်ပါ။",
  },
  {
    question: "\"Lifetime\" ဆိုတာ ဘာလဲ?",
    answer:
      "ဝယ်ထားတဲ့ major version တစ်ခုလုံးကို အမြဲသုံးနိုင်ပြီး အဲ့ဒီ version ရဲ့ update အားလုံး အခမဲ့ရပါတယ်။ နောက် major version ထွက်ရင် လျှော့ဈေးနဲ့ upgrade လုပ်နိုင်ပါတယ်။",
  },
  {
    question: "Phone နဲ့ သုံးလို့ရလား?",
    answer:
      "မရပါ။ Desktop App ကို Mac (Apple Silicon သို့မဟုတ် Intel) နဲ့ Windows 10/11 64-bit ကွန်ပျူတာမှာ install လုပ်ပြီး သုံးရပါတယ်။ Windows မှာ graphics memory 8 GB ရှိတဲ့ GPU လိုပါတယ်။",
  },
  {
    question: accountSafetyCopy.question,
    answer: accountSafetyCopy.body,
  },
  {
    question: "အင်တာနက် လိုလား?",
    answer:
      "License activate လုပ်ချိန်၊ license စစ်ချိန်၊ app update နဲ့ ပထမဆုံး download အတွက် လိုပါတယ်။ Recap ထုတ်တာကတော့ ကိုယ့်စက်ပေါ်မှာပဲ run ပါတယ်။ Link ကနေ ရုပ်ရှင်ဆွဲရင်တော့ အင်တာနက် လိုပါတယ်။",
  },
  {
    question: "စက်ဘယ်နှလုံး သုံးလို့ရလဲ?",
    answer: `${licenseMachineLimit} လုံးအထိ။ စက်ပြောင်းချင်ရင် app ထဲ ဒါမှမဟုတ် web account ကနေ deactivate လုပ်ပြီး နေရာလွတ်ယူနိုင်ပါတယ်။`,
  },
  {
    question: "Burmese voice နဲ့ subtitle ပါလား?",
    answer:
      "ပါပါတယ်။ Narration ကို မြန်မာ သို့မဟုတ် English နဲ့ ထုတ်နိုင်ပြီး burn-in စာတန်းထိုးနဲ့ SRT file ပါပါတယ်။ ရုပ်ရှင်ဘာသာ မရွေးပါ။ တရုတ်နဲ့ အင်္ဂလိပ် ရုပ်ရှင်တွေကို အဓိကထားပါတယ်။",
  },
  {
    question: "Recap အရှည်ကို ရွေးလို့ရလား?",
    answer:
      "မရသေးပါ။ Web app ရဲ့ Movie Recap နဲ့ တူတဲ့ အလိုအလျောက် cut ကို သုံးပါတယ်။",
  },
  {
    question: "ငွေပြန်အမ်းလား?",
    answer:
      "License ကို ငွေပြန်မအမ်းပါ။ မဝယ်ခင် system requirements ကို စစ်ပါ။",
  },
  {
    question: "Copyright နဲ့ monetization ကို အာမခံလား?",
    answer:
      "အာမမခံပါဘူး။ One Click AI Agent က auto edit လုပ်ပေးပြီး copyright လွတ်အောင် ကြိုးစားပြီး လုပ်ပေးပါတယ်။ ဒါပေမယ့် source rights, content quality, originality, platform rules နဲ့ account performance ပေါ်မူတည်ပါတယ်။ Platform approval, views, followers, income သို့မဟုတ် monetization ကို အာမမခံပါ။",
  },
]

export const movieRecapTestimonials: CreatorTestimonial[] = [
  {
    name: "Lwin Moe Wai",
    quote:
      "AI app အများကြီးပြောင်းသုံးပြီး အချိန်ကုန်စရာမလိုတော့ဘူး။ အသံရှင်းတဲ့ source ကို ရွေးပြီးထည့်လိုက်ရင် မိနစ်ပိုင်းအတွင်း Burmese recap video ရတယ်။",
  },
  {
    name: "Min Min",
    quote: "အဆင်ပြေတယ် သုံးရတာ။",
  },
  {
    name: "Ko Kyaw",
    quote: "Page လဲ cm အောင်ပီ။ Tt လဲအောင်ပီ အကို။",
  },
]

export const customerChannels: CreatorChannel[] = [
  {
    label: "Lwin Moe Wai · Facebook",
    href: "https://www.facebook.com/lwinmoe.wai.96",
  },
  {
    label: "behindyoureyes.mm · TikTok",
    href: "https://www.tiktok.com/@behindyoureyes.mm",
  },
  {
    label: "historypagesmm · TikTok",
    href: "https://www.tiktok.com/@historypagesmm?is_from_webapp=1&sender_device=pc",
  },
  {
    label: "coffee.mix435 · TikTok",
    href: "https://www.tiktok.com/@coffee.mix435?is_from_webapp=1&sender_device=pc",
  },
]

export const videoResources: VideoResource[] = [
  {
    slug: "movie-recap-walkthrough",
    toolSlug: "movie-recap",
    title: "Movie Recap Tool အသုံးပြုနည်း",
    description:
      "Movie Recap workflow နဲ့ source တင်ပြီး output ထုတ်ပုံကို ကြည့်ပါ။",
    type: "walkthrough",
    href: "https://www.youtube.com/watch?v=8afdKldjsPI&t=30s",
    linkLabel: "YouTube မှာကြည့်ရန်",
    status: "available",
  },
  {
    slug: "movie-recap-source-guide",
    toolSlug: "movie-recap",
    title: "Movie Recap result ကောင်းအောင် source ရွေးနည်း",
    description:
      "Source video quality က recap output ပေါ် ဘယ်လိုသက်ရောက်လဲဆိုတာ ဖတ်ကြည့်ပါ။",
    type: "quality-guide",
    href: "https://www.facebook.com/AICodeLab/posts/pfbid0jFpgqTxSgz3UGc5JLwhxSkgifkaAqGoerq1CFK8EFaaHTVsrep5pRDp6J4M5vgLfl",
    status: "available",
  },
]

export const guides: GuideArticle[] = [
  {
    slug: "getting-started",
    eyebrow: "Start here",
    title: "One Click AI Desktop ကို စတင်သုံးမယ်ဆိုရင်",
    description:
      "ရုပ်ရှင်ထည့်တာကနေ MP4 နဲ့ SRT ရတဲ့အထိ အခြေခံ workflow ကို တစ်ဆင့်ချင်း လိုက်လုပ်ပါ။",
    intro:
      "Beginner ဖြစ်ဖြစ် content ကို ပုံမှန် run နေသူဖြစ်ဖြစ် ရုပ်ရှင်ထည့်၊ setting ရွေး၊ recap ထုတ်ပြီး output ကို review လုပ်နိုင်အောင် ဒီ guide ကို စီထားပါတယ်။",
    sections: [
      {
        title: "၁။ App ကို install လုပ်ပြီး license key ထည့်ပါ",
        paragraphs: [
          "app.oneclickai.studio account ထဲက installer နဲ့ license key ကို ယူပါ။ ပထမဆုံးဖွင့်ချိန်မှာ key ထည့်ပြီး လိုအပ်တာတွေကို တစ်ခါ download လုပ်ပါမယ်။ Download ကို ရပ်ပြီး ပြန်ဆက်နိုင်ပါတယ်။",
        ],
        bullets: [
          "ရုပ်ရှင်ကို recap လုပ်ဖို့ Movie Recap",
          "ကိုယ့်အသံနဲ့ narration လိုရင် Voice Cloning",
          "Thumbnail Generator, Video Splitter နဲ့ Knowledge Video က Desktop App မှာ မကြာမီ",
        ],
      },
      {
        title: "၂။ သင့်တော်တဲ့ ရုပ်ရှင်ကို ထည့်ပါ",
        paragraphs: [
          "ရုပ်ရှင်ဖိုင်ကို ဆွဲထည့်ပါ၊ ဒါမှမဟုတ် link ကို paste လုပ်ပါ။ Source quality, story flow နဲ့ အသံရှင်းလင်းမှုက output အပေါ် သက်ရောက်နိုင်ပါတယ်။",
        ],
      },
      {
        title: "၃။ Voice, subtitle, timing နဲ့ mode ကို ရွေးပါ",
        paragraphs: [
          "Voice tab မှာ narrator ရွေးပါ။ Subtitles tab မှာ style ရွေးပါ။ Video tab မှာ မူရင်း logo နဲ့ စာတန်းကို ဖုံးပါ။ Live preview မှာ ထွက်မယ့်ပုံကို စစ်ပါ။",
        ],
      },
      {
        title: "၄။ Recap ထုတ်ပြီး output ကို review လုပ်ပါ",
        paragraphs: [
          "ပြီးတဲ့ recap ကို Movies/One Click AI (Mac) သို့မဟုတ် Videos\\One Click AI (Windows) ထဲမှာ MP4 နဲ့ SRT အဖြစ် သိမ်းပေးပါတယ်။ Publish မလုပ်ခင် voice, subtitle timing နဲ့ စာသားကို ပြန်စစ်ပါ။ ပြင်ချင်ရင် narration, subtitle, video setting ပြင်ပြီး ပြန် render နိုင်ပါတယ်။",
        ],
      },
    ],
    relatedToolSlugs: ["movie-recap", "voice-library"],
    videoResourceSlugs: ["movie-recap-walkthrough"],
  },
  {
    slug: "choose-a-source",
    eyebrow: "Source guidance",
    title: "Result ကောင်းဖို့ source ကို ဘယ်လိုရွေးမလဲ?",
    description:
      "အထူးသဖြင့် Movie Recap အတွက် source quality က output အပေါ် ဘယ်လိုသက်ရောက်လဲ သိထားပါ။",
    intro:
      "One Click AI က random video တစ်ခုခုတင်လိုက်တာနဲ့ ဘာပဲဖြစ်ဖြစ် result ကောင်းအောင်လုပ်ပေးတဲ့ magic tool မဟုတ်ပါဘူး။ Tool နဲ့ကိုက်တဲ့ source ကို ရွေးတာက workflow ရဲ့ အရေးကြီးဆုံးအပိုင်းတစ်ခုပါ။",
    sections: [
      {
        title: "Movie Recap အတွက် သင့်တော်တဲ့ source",
        paragraphs: [
          "Movie recap content အတွက် design လုပ်ထားတဲ့ tool ဖြစ်လို့ ဇာတ်လမ်း flow နဲ့ context ရှင်းတဲ့ video ကို သုံးပါ။",
        ],
        bullets: [
          "Movie story ပြောထားတဲ့ recap video",
          "ဇာတ်လမ်း flow ရှိတဲ့ video",
          "Scene တွေ story အလိုက် ဆက်သွားတဲ့ video",
          "Voiceover သို့မဟုတ် narration ပါတဲ့ video",
          "ကြည့်တဲ့သူ နားလည်အောင် ဇာတ်ကြောင်းရှင်းထားတဲ့ video",
        ],
      },
      {
        title: "ဘယ်လို source တွေက မသင့်တော်နိုင်လဲ",
        paragraphs: [
          "Random clip တွေမှာ story flow မရှင်းတာ၊ narration မရှိတာ၊ scene context မပြည့်တာတွေ ဖြစ်နိုင်ပါတယ်။ ဒီလို source တွေက output မကောင်းတာ၊ script မမှန်တာ၊ project fail ဖြစ်တာတွေ ဖြစ်စေနိုင်ပါတယ်။",
        ],
        bullets: [
          "Random animation clip သို့မဟုတ် AI-generated random video",
          "Cool edit, music edit သို့မဟုတ် funny clip",
          "Football highlight ကို Movie Recap tool ထဲ ထည့်တာ",
          "Drama behind-the-scenes နဲ့ scene compilation",
        ],
      },
      {
        title: "အသုံးပြုဖို့ လွယ်တဲ့ workflow",
        paragraphs: [
          "YouTube သို့မဟုတ် ကိုယ်အသုံးပြုခွင့်ရှိတဲ့ source library ထဲက story flow ကောင်းပြီး context ရှင်းတဲ့ movie recap-style video ကို ရွေးပါ။ Popular ဖြစ်တာတစ်ခုတည်းကို quality guarantee လို့ မယူဆဘဲ source ကို ကိုယ်တိုင် review လုပ်ပြီးမှ ထည့်ပါ။",
        ],
      },
      {
        title: "အလွယ်ပြောရရင်",
        paragraphs: [
          "One Click AI ကို Movie Recap လုပ်ဖို့ သုံးပါ။ Random video အကုန်လုံးကို recap generator ထဲထည့်ပြီး result ကောင်းလာမယ်လို့ မမျှော်လင့်ပါနဲ့။ Source video ကောင်းလေ output ကို နားလည်ပြီး ပြန်စစ်ရတာ ပိုလွယ်လေပါပဲ။",
        ],
      },
    ],
    relatedToolSlugs: ["movie-recap"],
    videoResourceSlugs: ["movie-recap-walkthrough", "movie-recap-source-guide"],
  },
]

export const exampleItems: ExampleItem[] = [
  {
    slug: "movie-recap-output",
    toolSlug: "movie-recap",
    title: "Movie Recap output example",
    sourceLabel: "Story-led recap source",
    outputLabel: "Burmese voice · subtitle · SRT",
    caption: "Approved Movie Recap screenshot or output sample ထည့်ရန်နေရာ။",
    alt: "One Click AI Movie Recap output example",
    imageSrc: null,
  },
  {
    slug: "thumbnail-generator-output",
    toolSlug: "thumbnail-generator",
    title: "Thumbnail Generator example",
    sourceLabel: "Video idea and thumbnail brief",
    outputLabel: "Horizontal or vertical AI thumbnail",
    caption: "Approved Thumbnail Generator example ထည့်ရန်နေရာ။",
    alt: "One Click AI Thumbnail Generator example",
    imageSrc: null,
  },
  {
    slug: "video-splitter-output",
    toolSlug: "video-splitter",
    title: "Video Splitter example",
    sourceLabel: "Completed video file",
    outputLabel: "Shorter clips",
    caption: "Approved Video Splitter output sample ထည့်ရန်နေရာ။",
    alt: "One Click AI Video Splitter example",
    imageSrc: null,
  },
  {
    slug: "knowledge-video-output",
    toolSlug: "knowledge-video",
    title: knowledgeVideoNotice,
    sourceLabel: "Knowledge-style source context",
    outputLabel: "Review-ready knowledge video workflow",
    caption: "Approved Knowledge Video output sample ထည့်ရန်နေရာ။",
    alt: "One Click AI Knowledge Video example",
    imageSrc: null,
  },
  {
    slug: "voice-library-output",
    toolSlug: "voice-library",
    title: "Voice Cloning example",
    sourceLabel: "Saved or cloned voice asset",
    outputLabel: "Voice asset used in supported workflow",
    caption: "Approved Voice Cloning example ထည့်ရန်နေရာ။",
    alt: "One Click AI Voice Cloning example",
    imageSrc: null,
  },
]

export const hasApprovedExampleAssets = exampleItems.some((item) =>
  Boolean(item.imageSrc)
)

export function getSupportUrl(channel: SupportChannel) {
  return siteConfig.support[channel]
}

export function getToolBySlug(value: string) {
  const result = toolSlugSchema.safeParse(value)
  return result.success
    ? tools.find((tool) => tool.slug === result.data)
    : undefined
}

export function getGuideBySlug(value: string) {
  const result = guideSlugSchema.safeParse(value)
  return result.success
    ? guides.find((guide) => guide.slug === result.data)
    : undefined
}

export function getVideoResourceBySlug(value: string) {
  return videoResources.find((resource) => resource.slug === value)
}

export function getVideoResourcesForTool(toolSlug: ToolSlug) {
  return videoResources.filter((resource) => resource.toolSlug === toolSlug)
}

export function getExamplesForTool(toolSlug: ToolSlug) {
  return exampleItems.filter((example) => example.toolSlug === toolSlug)
}

export function getLicenseCtaHref() {
  return regularPreOrderViaSupport ? getSupportUrl("messenger") : siteConfig.appUrl
}

export const licensePurchaseInstructions = regularPreOrderViaSupport
  ? `Regular License ကို ${licenseOffers.regular.price} MMK နဲ့ Pre-order မှာနိုင်ပါပြီ။ ငွေမလွှဲခင် Messenger မှာ “Desktop” လို့ ပို့ပြီး Support ဆီက ငွေပေးချေမှု အချက်အလက်ကို အတည်ပြုပါ။${preOrderDeliveryNote}`
  : `App မှာ Desktop License ရွေးပြီး KBZPay နဲ့ ငွေလွှဲပါ။ Support က approve လုပ်ပြီးရင် key နဲ့ installer ကို account ထဲမှာ ရပါမယ်။${preOrderDeliveryNote}`

export const howToBuySteps = regularPreOrderViaSupport ? [
  { number: "01", title: "Messenger မှာ “Desktop” လို့ ပို့ပါ", description: "Regular License Pre-order အတွက် One Click AI Support ကို ဆက်သွယ်ပါ။" },
  { number: "02", title: "ငွေမလွှဲခင် Support နဲ့ အတည်ပြုပါ", description: `${licenseOffers.regular.price} MMK ဈေးနှုန်းနဲ့ ငွေပေးချေရမယ့် အဆင့်တွေကို Support ဆီမှာ အတည်ပြုပါ။` },
  { number: "03", title: "Launch နေ့မှာ key နဲ့ installer ယူပါ", description: `${desktopDeliveryLabel} မှာ ကိုယ့် account ထဲကနေ key နဲ့ installer ကို ယူနိုင်ပါမယ်။` },
] as const : [
  {
    number: "01",
    title: "Link ကို Chrome သို့မဟုတ် Safari မှာ ဖွင့်ပါ",
    description:
      "Link ကို copy ယူပြီး Chrome သို့မဟုတ် Safari မှာ ဖွင့်ပါ။ Messenger, Facebook, Telegram ထဲက browser မသုံးပါနဲ့။",
  },
  {
    number: "02",
    title: "Gmail နဲ့ account ဖွင့်ပါ",
    description: "app.oneclickai.studio မှာ Gmail သုံးပြီး account ဖွင့်ပါ။",
  },
  {
    number: "03",
    title: "Desktop License ရွေးပြီး KBZPay နဲ့ ငွေလွှဲပါ",
    description: "App ထဲမှာ Desktop License ကို ရွေးပြီး KBZPay နဲ့ ငွေလွှဲပါ။",
  },
  {
    number: "04",
    title: "Approve ရရင် Key နဲ့ App ကို ယူပါ",
    description:
      `Payment screenshot တင်ပြီး Support က approve လုပ်ပေးရင် license key နဲ့ macOS/Windows installer ကို account ထဲမှာ ရပါမယ်။${preOrderDeliveryNote}`,
  },
] as const

export const desktopStills = {
  lastHarbor: "/images/desktop/stills/last-harbor.webp",
  nightTrain: "/images/desktop/stills/night-train.webp",
  redLantern: [
    "/images/desktop/stills/red-lantern-01.webp",
    "/images/desktop/stills/red-lantern-02.webp",
    "/images/desktop/stills/red-lantern-03.webp",
  ],
} as const

export const desktopAppNewRecapLabel = "ရုပ်ရှင်အသစ်"

export const desktopAppRecaps = [
  { title: "The Last Harbor", still: desktopStills.lastHarbor, progress: 72 },
  { title: "Night Train", still: desktopStills.nightTrain, progress: null },
  { title: "Red Lantern", still: desktopStills.redLantern[0], progress: null },
] as const

export const desktopRecapStages = [
  "ရုပ်ရှင်ယူ",
  "နားထောင်",
  "Narration ရေး",
  "အသံသွင်း",
  "Video ထုတ်",
] as const

export const desktopRecapActiveStage = 3

export const desktopSetupDemo = {
  film: "The Last Harbor",
  readyLabel: "✓ အဆင်သင့်",
  filmMeta: "1:52:10 · 1080p · Chinese",
  changeFilmLabel: "ရုပ်ရှင် ပြောင်းရန်",
  sampleLabel: "Shoon နဲ့ ၁၀ စက္ကန့် နားထောင်ရန်",
  previewNote: "Setting ပြောင်းတိုင်း preview ချက်ချင်း ပြောင်းပါတယ်။",
  languageLabel: "Narration ဘာသာ",
  languages: ["မြန်မာ", "English"],
  voiceLabel: "အသံ · Play နှိပ်ပြီး နားထောင်ပါ",
  lengthLabel: "Recap အရှည်",
  lengths: ["တို", "အလယ်အလတ်", "ရှည်"],
  activeLength: 1,
  estimate: "ဒီစက်ပေါ်မှာ ၂၅ မိနစ်ခန့်",
  rememberNote: "Setting တွေကို နောက်တစ်ခါအတွက် မှတ်ထားပါတယ်",
  action: "Recap လုပ်မယ်",
} as const

export type DesktopBatchStatus = "done" | "failed" | "running" | "waiting"

export const desktopBatchDemo = {
  title: "Red Lantern",
  current: "Episode 03",
  meta: "မြန်မာ · Shoon",
  summary: "Video ၃ / ၆ · ၁ ပြီး · ၁ ကျော်ခဲ့",
  timeLeft: "အားလုံး ကျန်ချိန် ၂၈ မိနစ်ခန့်",
  step: "အသံသွင်းနေပါတယ်",
  videoTimeLeft: "ဒီ video ကျန်ချိန် ၄ မိနစ်ခန့်",
  cancelLabel: "အားလုံး ရပ်ရန်",
  episodes: [
    { name: "Episode 01", status: "done", still: desktopStills.redLantern[0] },
    { name: "Episode 02", status: "failed", still: desktopStills.redLantern[1] },
    { name: "Episode 03", status: "running", still: desktopStills.redLantern[2] },
    { name: "Episode 04", status: "waiting", still: desktopStills.redLantern[0] },
    { name: "Episode 05", status: "waiting", still: desktopStills.redLantern[1] },
    { name: "Episode 06", status: "waiting", still: desktopStills.redLantern[2] },
  ],
} as const

export const desktopBatchStatusLabels: Record<DesktopBatchStatus, string> = {
  done: "ပြီးပါပြီ",
  failed: "မအောင်မြင်လို့ ကျော်ခဲ့",
  running: "ကျန်ချိန် ၄ မိနစ်",
  waiting: "စောင့်နေ",
}

export const desktopOutputFiles = [
  { name: "The Last Harbor", kind: "mp4" },
  { name: "The Last Harbor", kind: "srt" },
  { name: "Night Train", kind: "mp4" },
  { name: "Night Train", kind: "srt" },
  { name: "Red Lantern", kind: "mp4" },
  { name: "Red Lantern", kind: "srt" },
] as const

export const desktopSteps = [
  {
    title: "ရုပ်ရှင်ကို ရွေးပါ",
    description:
      "ဖိုင်ကို ဆွဲထည့်ပါ၊ ဒါမှမဟုတ် link ကို paste လုပ်ပါ။ တစ်ကားထက်ပိုလည်း တစ်ခါတည်း ထည့်နိုင်ပါတယ်။",
  },
  {
    title: "အသံနဲ့ စာတန်းထိုး ရွေးပါ",
    description:
      "Narrator အသံ၊ subtitle style နဲ့ မူရင်း logo/စာတန်းကို ဖုံးမယ့်နေရာ ရွေးပါ။ Preview မှာ ထွက်မယ့်ပုံအတိုင်း မြင်ရပါမယ်။",
  },
  {
    title: "Recap ကို ယူပါ",
    description:
      "Recap video နဲ့ SRT ဖိုင်ကို Movies (Mac) သို့မဟုတ် Videos (Windows) folder ထဲ အလိုအလျောက် သိမ်းပေးပါတယ်။ TikTok, Reels, Shorts မှာ တန်းတင်နိုင်ပါတယ်။",
  },
] as const

export const desktopPickPoints = [
  "ဖိုင်ကို ဆွဲထည့်ပါ၊ ဒါမှမဟုတ် link paste လုပ်ပါ။ Download progress၊ file size နဲ့ ကျန်ချိန်ကို ပြပါတယ်။",
  "တစ်ခါ download လုပ်ပြီးသား link ကို ထပ်မဆွဲပါ။",
  "ဘာသာစကား မရွေးပါ။ တရုတ်၊ အင်္ဂလိပ် ရုပ်ရှင်တွေကို အဓိကထားပါတယ်။ Narration ကို မြန်မာ သို့မဟုတ် English နဲ့ ထုတ်နိုင်ပါတယ်။",
] as const

export const desktopBenefits = [
  {
    title: "Credit မကုန်ပါ",
    description:
      "Recap တိုင်း ကိုယ့်စက်ပေါ်မှာ run တာမို့ ကားတစ်ကားချင်းစီအတွက် credit မနှုတ်ပါ။",
  },
  {
    title: "ChatGPT နဲ့ Gemini အကောင့်တွေ မလိုပါ",
    description:
      "သင့်အကောင့်တွေကို Login ဝင်ခိုင်းတာ၊ ထိန်းချုပ်တာ လုံးဝမလုပ်ပါ။ Account Ban စိတ်ပူစရာ မလိုပါဘူး။",
  },
  {
    title: "ရုပ်ရှင်က ကိုယ့်စက်ထဲမှာပဲ",
    description: "ရုပ်ရှင်၊ transcript၊ narration တွေ အင်တာနက်ပေါ် မရောက်ပါ။",
  },
  {
    title: "ကားအများကြီး တစ်ခါတည်း",
    description:
      "Batch နဲ့ တစ်ကားချင်း recap ထုတ်မလား၊ ကားအားလုံးကို recap တစ်ပုဒ်တည်း ပေါင်းမလား ရွေးပါ။",
  },
  {
    title: "ရပ်သွားလည်း ဆက်လုပ်ပေးတယ်",
    description:
      "App ပိတ်သွားရင်၊ crash ဖြစ်ရင် ရပ်ခဲ့တဲ့နေရာကနေ ဆက်လုပ်ပါတယ်။",
  },
] as const

export const desktopVoiceProfiles = ["Shoon", "Thazin", "Ko Banyar", "Htet Myat"] as const

export const desktopSetupTabs = [
  {
    name: "Voice",
    description: `${desktopVoiceProfiles.join(", ")} ထဲက ရွေးပြီး sample နားထောင်ပါ။ Voice Cloning နဲ့ ကိုယ့်အသံကိုလည်း သုံးနိုင်ပါတယ်။`,
  },
  {
    name: "Subtitles",
    description: "Built-in style ရွေးပါ၊ ကိုယ်ပိုင် style ဖန်တီးပြီး save ပါ။",
  },
  {
    name: "Video",
    description: "မူရင်း logo နဲ့ မူရင်း စာတန်းကို box နဲ့ ဖုံးပါ။",
  },
  {
    name: "Live preview",
    description:
      "Setting အားလုံးပါတဲ့ frame ကို render မလုပ်ခင် မြင်ရပါတယ်။ Final video နဲ့ တစ်ထပ်တည်းပါ။",
  },
] as const

export const desktopRunningPoints = [
  "Running screen မှာ လက်ရှိအဆင့်နဲ့ ကျန်ချိန်ကို ပြပါတယ်။",
  "ရုပ်ရှင်ထဲက dialogue ပြီးရင် narration စာကြောင်းတွေ တစ်ကြောင်းချင်း ပေါ်လာပါတယ်။",
  "အသံမသွင်းရသေးတဲ့ narration စာကြောင်းကို ပြင်နိုင်ပါတယ်။",
  "Recap အများကြီး တပြိုင်နက် run နိုင်ပါတယ်။ ရပ်ထားတာ၊ crash ဖြစ်သွားတာ ရှိရင် ရပ်ခဲ့တဲ့နေရာကနေ ဆက်ပါတယ်။",
] as const

export const desktopBatchModes = [
  {
    name: "Separate",
    description:
      "ကားတစ်ကားကို recap တစ်ပုဒ်စီ။ ကားတစ်ကားချင်းစီ setting သီးသန့်ပေးနိုင်ပါတယ်။ ပြီးရင် ဘယ်နှကား ပြီး၊ ဘယ်နှကား မအောင်မြင်ဆိုတာ ပြောပါတယ်။",
  },
  {
    name: "Combined",
    description:
      "ကားအားလုံးကို အစဉ်လိုက် recap တစ်ပုဒ်တည်း ပေါင်းပါ။ အပိုင်းတစ်ခုချင်း ရပ်လိုက်၊ ဆက်လိုက် လုပ်နိုင်ပါတယ်။",
  },
] as const

export const desktopFinishPoints = [
  "ပြီးသွားတဲ့ recap video နဲ့ SRT ဖိုင်ကို Movies (Mac) သို့မဟုတ် Videos (Windows) folder ထဲ အလိုအလျောက် သိမ်းပေးပါတယ်။",
  "Export နဲ့ ကြိုက်တဲ့ folder ထဲ copy ထပ်သိမ်းနိုင်ပါတယ်။",
  "Narration၊ စာတန်းထိုး၊ video setting ကို ပြင်ပြီး ပြန် render ပါ။ ပြင်လိုက်တဲ့အပိုင်းကိုပဲ ပြန်လုပ်ပါတယ်။",
] as const

export const desktopOnlineUses = [
  "License activate လုပ်ချိန်နဲ့ license စစ်ချိန်",
  "App update",
  "ပထမဆုံး တစ်ခါ download",
  "Link ကနေ ရုပ်ရှင်ဆွဲချိန်",
] as const

export const desktopLocalData = ["ရုပ်ရှင်", "Transcript", "Narration", "အသံ", "Recap video"] as const

export type SystemRequirement = {
  label: string
  mac: string
  windows: string
}

export const desktopSystemRequirements: SystemRequirement[] = [
  {
    label: "OS",
    mac: "macOS 13.4 Ventura နဲ့ အထက်",
    windows: "Windows 10 (22H2) သို့မဟုတ် Windows 11, 64-bit။ Windows on ARM မရပါ။",
  },
  {
    label: "Processor",
    mac: "Apple Silicon (M1 နဲ့ အထက်) ကို အကြံပြုပါတယ်။ Intel Mac လည်း ရပေမယ့် နှေးပါတယ်။",
    windows: "64-bit (x64) processor",
  },
  {
    label: "Memory",
    mac: "အနည်းဆုံး 8 GB၊ 16 GB အကြံပြု",
    windows: "အနည်းဆုံး 8 GB၊ 16 GB အကြံပြု",
  },
  {
    label: "GPU",
    mac: "Mac မှာ ပါပြီးသား၊ ထပ်မလိုပါ",
    windows: "Graphics memory 8 GB ရှိတဲ့ GPU လိုပါတယ်",
  },
  {
    label: "Disk",
    mac: "ပထမဆုံး download အတွက် နေရာ 15 GB ခန့်",
    windows: "ပထမဆုံး download အတွက် နေရာ 15 GB ခန့်",
  },
  {
    label: "Internet",
    mac: "Activate နဲ့ ပထမဆုံး download အတွက် တစ်ခါ။ ပြီးရင် license စစ်ချိန်၊ update နဲ့ link ကနေ ရုပ်ရှင်ဆွဲချိန်မှာပဲ လိုပါတယ်။",
    windows: "Mac နဲ့ အတူတူပါ",
  },
]

const licenseClosingCopy: Record<LicenseTier, { title: string; description: string }> = {
  founding: {
    title: "Founding batch မှာ နေရာ ၂၀ ပဲ ရှိပါတယ်",
    description: `Pre-order ဈေး ${licenseOffers.founding.price} MMK က release date မတိုင်ခင်အထိပါ။ Release ပြီးရင် ${licenseOffers.regular.price} MMK ပါ။ app.oneclickai.studio မှာ ဝယ်ပါ။ Key နဲ့ installer ကို release date (${desktopReleaseLabel}) မှာ account ထဲ ရပါမယ်။`,
  },
  regular: {
    title: regularPreOrderViaSupport ? "Regular License ကို Pre-order မှာနိုင်ပါပြီ" : "Movie Recap ကို ကိုယ့်စက်ပေါ်မှာ စထုတ်ပါ",
    description: regularPreOrderViaSupport ? licensePurchaseInstructions : `${licenseOffers.regular.price} MMK တစ်ခါဝယ်ရုံပါ။ app.oneclickai.studio မှာ ဝယ်ပြီး key နဲ့ installer ကို account ထဲမှာ ယူပါ။`,
  },
}

export const activeLicenseClosingCopy = licenseClosingCopy[activeLicenseTier]

export const desktopRunningDemo = {
  film: "The Last Harbor",
  meta: "မြန်မာ · Shoon",
  cancelLabel: "ရပ်ရန်",
  step: "အသံသွင်းနေပါတယ်",
  timeLeft: "ကျန်ချိန် ၆ မိနစ်ခန့်",
  dialogue: "We leave at dawn. Don't look back.",
  narration: [
    {
      text: "အရုဏ်တက်ချိန်မှာ သူတို့ မြို့ကနေ တိတ်တဆိတ် ထွက်ခွာဖို့ ဆုံးဖြတ်လိုက်ကြပါတယ်။",
      state: "recorded",
    },
    {
      text: "ဒါပေမဲ့ သူမ မသိခဲ့တာက နောက်ကနေ တစ်စုံတစ်ယောက် လိုက်လာနေတာပါပဲ။",
      state: "recording",
    },
    {
      text: "ဆိပ်ကမ်းရောက်တော့ သင်္ဘောက ထွက်သွားနှင့်ပြီ ဖြစ်နေပါတယ်။",
      state: "editable",
    },
  ],
} as const

export const desktopRunningPanels = {
  source: {
    title: "ရုပ်ရှင်ထဲက စကား",
    meta: "Chinese",
    lines: [
      { time: "00:01:12", text: "我们天亮就走。" },
      { time: "00:01:16", text: "别回头。" },
      { time: "00:01:25", text: "船几点开？" },
    ],
  },
  narration: {
    title: "ရေးပြီးသား Narration",
    meta: "၁၃ ကြောင်း",
    times: ["00:00", "00:14", "00:31"],
  },
} as const

export const narrationStateLabels = {
  recorded: "အသံသွင်းပြီး",
  recording: "အသံသွင်းနေ",
  editable: "ပြင်နိုင်သေး",
} as const

export const desktopDemoLabel = "ဥပမာ ပြသချက်"
