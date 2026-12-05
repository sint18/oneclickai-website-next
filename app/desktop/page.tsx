import type { Metadata } from "next"

import { DesktopPage } from "@/components/marketing/desktop-page"

export const metadata: Metadata = {
  title: "One Click AI Desktop",
  description:
    "Mac နဲ့ Windows အတွက် Movie Recap app။ မြန်မာ narration၊ အသံ၊ စာတန်းထိုးပါတဲ့ recap ကို credit မကုန်ဘဲ ထုတ်ပါ။ တစ်ခါဝယ် license။",
  alternates: {
    canonical: "/desktop",
  },
}

export default function Page() {
  return <DesktopPage />
}
