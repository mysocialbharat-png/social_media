import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-green-50">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          {/* Hero Section */}
          <div className="mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              भारत का अपना
              <span className="text-orange-600 block">Social Platform</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Share your thoughts, connect with your community, and engage in meaningful conversations in your language.
            </p>
          </div>

          {/* Auth Cards */}
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto mb-12">
            <Card className="border-2 hover:border-orange-200 transition-colors">
              <CardHeader>
                <CardTitle className="text-orange-600">Join the Community</CardTitle>
                <CardDescription>Create your account and start sharing your voice</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/signup">
                  <Button className="w-full bg-orange-600 hover:bg-orange-700">Sign Up</Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-green-200 transition-colors">
              <CardHeader>
                <CardTitle className="text-green-600">Welcome Back</CardTitle>
                <CardDescription>Sign in to continue your conversations</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/login">
                  <Button
                    variant="outline"
                    className="w-full border-green-600 text-green-600 hover:bg-green-50 bg-transparent"
                  >
                    Sign In
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-8 text-left">
            <div className="text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-orange-600 text-xl">🗣️</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Multi-Language Support</h3>
              <p className="text-gray-600 text-sm">Express yourself in Hindi, English, or any regional language</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-green-600 text-xl">🏘️</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Local Communities</h3>
              <p className="text-gray-600 text-sm">Connect with people from your city and region</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-blue-600 text-xl">💭</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Share Ideas</h3>
              <p className="text-gray-600 text-sm">Discuss politics, culture, and current affairs openly</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
