import type { Metadata } from "next"
import { Suspense } from "react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { ChatInterface } from "@/components/chat/chat-interface"
import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export const metadata: Metadata = {
  title: "AI Chat Assistant - EatzHub",
  description: "Chat with our AI assistant for help with orders, recommendations, and more.",
}

export default function ChatPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container py-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-4">AI Chat Assistant</h1>
            <p className="text-muted-foreground">
              Get instant help with your orders, menu questions, and restaurant recommendations
            </p>
          </div>

          <Card>
            <CardContent className="p-6">
              <Suspense fallback={<ChatInterfaceSkeleton />}>
                <ChatInterface />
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
