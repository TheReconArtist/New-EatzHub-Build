import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Suspense } from "react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { ChatInterface } from "@/components/chat/chat-interface"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { getRestaurantBySlug } from "@/lib/actions/restaurants"
import { MessageCircle, Bot } from "lucide-react"

interface RestaurantChatPageProps {
  params: {
    slug: string
  }
}

export async function generateMetadata({ params }: RestaurantChatPageProps): Promise<Metadata> {
  const restaurant = await getRestaurantBySlug(params.slug)

  if (!restaurant) {
    return {
      title: "Restaurant Not Found - EatzHub",
    }
  }

  return {
    title: `Chat with ${restaurant.name} - EatzHub`,
    description: `Get instant help and recommendations from ${restaurant.name}'s AI assistant.`,
  }
}

export default async function RestaurantChatPage({ params }: RestaurantChatPageProps) {
  const restaurant = await getRestaurantBySlug(params.slug)

  if (!restaurant) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container py-8">
        <div className="max-w-6xl mx-auto">
          {/* Restaurant Header */}
          <div className="text-center mb-8">
            <Badge variant="secondary" className="mb-4">
              <MessageCircle className="h-3 w-3 mr-1" />
              Restaurant Chat
            </Badge>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Chat with <span className="text-primary">{restaurant.name}</span>
            </h1>
            <p className="text-muted-foreground">Get instant help with menu questions, recommendations, and orders</p>
          </div>

          {/* Restaurant Info Card */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Bot className="h-5 w-5 mr-2" />
                {restaurant.name} AI Assistant
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="font-medium">Cuisine:</span> {restaurant.cuisines[0]?.name}
                </div>
                <div>
                  <span className="font-medium">Delivery:</span> {restaurant.etaMin}-{restaurant.etaMax} min
                </div>
                <div>
                  <span className="font-medium">Rating:</span> ⭐ {restaurant.rating}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Chat Interface */}
          <Card>
            <CardContent className="p-6">
              <Suspense fallback={<ChatInterfaceSkeleton />}>
                <ChatInterface restaurantId={restaurant.id} restaurantName={restaurant.name} />
              </Suspense>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}

function ChatInterfaceSkeleton() {
  return (
    <div className="flex h-[600px] border rounded-lg overflow-hidden">
      <div className="w-80 border-r bg-muted/50 p-4">
        <Skeleton className="h-6 w-32 mb-4" />
        <div className="space-y-2">
          {Array.from({ length: 5 }, (_, i) => (
            <Skeleton key={i} className="h-16 w-full" />
          ))}
        </div>
      </div>
      <div className="flex-1 flex flex-col">
        <div className="p-4 border-b">
          <Skeleton className="h-8 w-48" />
        </div>
        <div className="flex-1 p-4">
          <div className="space-y-4">
            {Array.from({ length: 3 }, (_, i) => (
              <div key={i} className="flex items-start space-x-3">
                <Skeleton className="h-8 w-8 rounded-full" />
                <Skeleton className="h-12 w-64" />
              </div>
            ))}
          </div>
        </div>
        <div className="p-4 border-t">
          <Skeleton className="h-10 w-full" />
        </div>
      </div>
    </div>
  )
}
