import type { Metadata } from "next"
import OnboardClientPage from "./onboard-client"

export const metadata: Metadata = {
  title: "Restaurant Onboarding - EatzHub",
  description: "Join EatzHub and start keeping 100% of your order value. Quick and easy restaurant onboarding.",
}

export default function OnboardPage() {
  return <OnboardClientPage />
}
