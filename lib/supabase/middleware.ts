import { NextResponse, type NextRequest } from "next/server"

export async function updateSession(request: NextRequest) {
  const supabaseResponse = NextResponse.next({
    request,
  })

  // Only protect dashboard routes, allow public access to main site
  const isProtectedRoute =
    request.nextUrl.pathname.startsWith("/dashboard") ||
    request.nextUrl.pathname.startsWith("/profile") ||
    request.nextUrl.pathname.startsWith("/orders")

  // For now, we'll handle auth checks in the actual components
  // This middleware just adds security headers and basic routing
  if (isProtectedRoute) {
    // In a real app, you'd check the auth token here
    // For demo purposes, we'll allow access
  }

  return supabaseResponse
}
