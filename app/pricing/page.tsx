import type { Metadata } from "next"

import { PricingPage } from "@/components/marketing/content-pages"
import { licenseMachineLimit, licenseOffers } from "@/lib/site-content"

export const metadata: Metadata = {
  title: "Pricing",
  description: `One Click AI Desktop license: Founding ${licenseOffers.founding.price} MMK၊ Regular ${licenseOffers.regular.price} MMK။ တစ်ခါဝယ်ရုံ၊ လစဉ်ကြေး မရှိ၊ စက် ${licenseMachineLimit} လုံးအထိ။`,
  alternates: {
    canonical: "/pricing",
  },
}

export default function Page() {
  return <PricingPage />
}
