import { auth } from "@/lib/auth"
import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

// Protected routes that require authentication
const protectedRoutes = [
  "/",
  "/api/people",
  "/digital-twin",
  "/api/digital-twin"
]

export async function middleware(request: NextRequest) {
  try {
    const session = await auth()
    const { pathname } = request.nextUrl
    
    // Add debugging
    console.log('Middleware - Path:', pathname)
    console.log('Middleware - Session:', !!session)

    // Check if the current path is a protected route
    const isProtectedRoute = protectedRoutes.some(route => 
      pathname === route || pathname.startsWith(route + "/")
    )

    console.log('Middleware - Is protected route:', isProtectedRoute)

    // If it's a protected route and user is not authenticated
    if (isProtectedRoute && !session) {
      console.log('Middleware - Redirecting to signin')
      // Redirect to sign-in page
      const signInUrl = new URL("/auth/signin", request.url)
      signInUrl.searchParams.set("callbackUrl", pathname)
      return NextResponse.redirect(signInUrl)
    }

    console.log('Middleware - Allowing request')
    return NextResponse.next()
  } catch (error) {
    console.error('Middleware error:', error)
    return NextResponse.next()
  }
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api/auth (auth routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public (public files)
     */
    "/((?!api/auth|_next/static|_next/image|favicon.ico|public).*)",
  ],
}