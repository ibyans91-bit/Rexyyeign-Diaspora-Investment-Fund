import { updateSession } from "@/lib/supabase/middleware"
import type { NextRequest } from "next/server"

export async function middleware(request: NextRequest) {
  // Allow public access to impact dashboard, jobs, and preview pages
  if (
    request.nextUrl.pathname.startsWith('/impact-dashboard') ||
    request.nextUrl.pathname.startsWith('/jobs') ||
    request.nextUrl.pathname.startsWith('/public-preview') ||
    request.nextUrl.pathname.startsWith('/api/impact-dashboard')
  ) {
    return
  }
  
  return await updateSession(request)
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
}
