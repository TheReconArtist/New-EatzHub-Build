"use server"

import Stripe from "stripe"
import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-12-18.acacia",
})

export async function createCustomerPortalSession() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    throw new Error("Unauthorized")
  }

  // Get restaurant to find Stripe customer ID
  const { data: restaurant } = await supabase
    .from("restaurants")
    .select("stripe_customer_id")
    .eq("owner_id", user.id)
    .single()

  if (!restaurant?.stripe_customer_id) {
    throw new Error("No Stripe customer found")
  }

  // Create portal session
  const session = await stripe.billingPortal.sessions.create({
    customer: restaurant.stripe_customer_id,
    return_url: `${process.env.NEXT_PUBLIC_URL || "http://localhost:3000"}/dashboard/merchant?tab=settings`,
  })

  redirect(session.url)
}
