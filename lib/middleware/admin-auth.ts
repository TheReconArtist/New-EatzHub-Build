import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function adminAuthMiddleware(request: NextRequest) {
  const supabase = createClient()

  // Get the session
  const {
    data: { session },
    error,
  } = await supabase.auth.getSession()

  if (error || !session) {
    return NextResponse.redirect(new URL("/auth/login", request.url))
  }

  // Check if user is admin
  const { data: adminUser, error: adminError } = await supabase
    .from("admin_users")
    .select("*")
    .eq("email", session.user.email)
    .single()

  if (adminError || !adminUser || !adminUser.is_active) {
    return NextResponse.redirect(new URL("/unauthorized", request.url))
  }

  // User is authenticated and is an admin
  return NextResponse.next()
}

export function withAdminAuth(handler: (req: NextRequest) => Promise<NextResponse>) {
  return async (req: NextRequest) => {
    const authCheck = await adminAuthMiddleware(req)
    if (authCheck.status === 307 || authCheck.status === 308) {
      return authCheck
    }
    return handler(req)
  }
}
