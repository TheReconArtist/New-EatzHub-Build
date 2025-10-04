import { createClient } from "@/lib/supabase/server"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get("code")
  const next = searchParams.get("next") ?? "/"

  if (code) {
    const supabase = await createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)

    if (!error) {
      // Get user profile to determine redirect
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (user) {
        const { data: profile } = await supabase.from("profiles").select("user_type").eq("id", user.id).single()

        // Redirect based on user type
        if (profile?.user_type === "restaurant_owner") {
          return NextResponse.redirect(`${origin}/dashboard/restaurant`)
        } else if (profile?.user_type === "delivery_driver") {
          return NextResponse.redirect(`${origin}/dashboard/driver`)
        } else if (profile?.user_type === "admin") {
          return NextResponse.redirect(`${origin}/dashboard/admin`)
        }
      }

      return NextResponse.redirect(`${origin}${next}`)
    }
  }

  // Return the user to an error page with instructions
  return NextResponse.redirect(`${origin}/auth/auth-code-error`)
}
