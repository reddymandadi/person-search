"use client"

import { signIn, getProviders } from "next-auth/react"
import { useState, useEffect, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Github, Mail } from "lucide-react"

type Provider = {
  id: string
  name: string
}

function SignInForm() {
  const [providers, setProviders] = useState<Record<string, Provider> | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const searchParams = useSearchParams()
  const error = searchParams?.get("error")
  const callbackUrl = searchParams?.get("callbackUrl") || "/"

  useEffect(() => {
    const setupProviders = async () => {
      const providersResponse = await getProviders()
      setProviders(providersResponse)
    }
    setupProviders()
  }, [])

  const handleSignIn = async (providerId: string) => {
    setIsLoading(true)
    try {
      await signIn(providerId, { callbackUrl })
    } catch (error) {
      console.error("Sign in error:", error)
      setIsLoading(false)
    }
  }

  const getErrorMessage = (error: string) => {
    switch (error) {
      case "OAuthSignin":
        return "Error in constructing an authorization URL."
      case "OAuthCallback":
        return "Error in handling the response from an OAuth provider."
      case "OAuthCreateAccount":
        return "Could not create OAuth account."
      case "EmailCreateAccount":
        return "Could not create email account."
      case "Callback":
        return "Error in the OAuth callback handler route."
      case "OAuthAccountNotLinked":
        return "Email already exists with different provider. Please use the original sign-in method."
      case "EmailSignin":
        return "Check your email address."
      case "CredentialsSignin":
        return "Sign in failed. Check the details you provided are correct."
      case "SessionRequired":
        return "Please sign in to access this page."
      default:
        return "Unable to sign in."
    }
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl text-center">Welcome to Person Search</CardTitle>
        <CardDescription className="text-center">
          Sign in to your account to manage your contacts
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {error && (
          <Alert variant="destructive">
            <AlertDescription>
              {getErrorMessage(error)}
            </AlertDescription>
          </Alert>
        )}
        
        {providers && Object.values(providers).map((provider: Provider) => (
          <div key={provider.name}>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => handleSignIn(provider.id)}
              disabled={isLoading}
            >
              {provider.id === "google" && <Mail className="mr-2 h-4 w-4" />}
              {provider.id === "github" && <Github className="mr-2 h-4 w-4" />}
              {isLoading ? "Signing in..." : `Sign in with ${provider.name}`}
            </Button>
          </div>
        ))}

        <div className="text-center text-sm text-gray-600 mt-4">
          <p>Secure authentication powered by Auth.js</p>
        </div>
      </CardContent>
    </Card>
  )
}

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <Suspense fallback={
        <Card className="w-full max-w-md">
          <CardContent className="p-6">
            <div className="animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto mb-4"></div>
              <div className="h-10 bg-gray-200 rounded mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto"></div>
            </div>
          </CardContent>
        </Card>
      }>
        <SignInForm />
      </Suspense>
    </div>
  )
}