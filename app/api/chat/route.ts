import type { NextRequest } from "next/server"
import { createClient } from "@/lib/supabase/server"
import { getRestaurantAIConfig, addChatMessage } from "@/lib/actions/chat"
import { streamText } from "ai"
import { openai } from "@ai-sdk/openai"

export async function POST(req: NextRequest) {
  try {
    const { messages, sessionId, restaurantId } = await req.json()

    if (!sessionId) {
      return new Response("Session ID required", { status: 400 })
    }

    // Verify user has access to this session
    const supabase = await createClient()
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return new Response("Authentication required", { status: 401 })
    }

    const { data: session, error: sessionError } = await supabase
      .from("chat_sessions")
      .select("*")
      .eq("id", sessionId)
      .eq("user_id", user.id)
      .single()

    if (sessionError || !session) {
      return new Response("Session not found", { status: 404 })
    }

    // Get AI configuration for the restaurant
    let systemPrompt =
      "You are a helpful AI assistant for food delivery. Help customers with their questions and orders."
    let aiModel = "gpt-4o-mini"
    let maxTokens = 1000
    let temperature = 0.7

    if (restaurantId) {
      const aiConfig = await getRestaurantAIConfig(restaurantId)
      if (aiConfig && aiConfig.is_enabled) {
        systemPrompt = aiConfig.system_prompt || systemPrompt
        aiModel = aiConfig.ai_model
        maxTokens = aiConfig.max_tokens
        temperature = aiConfig.temperature
      }
    }

    // Add system message if this is a restaurant-specific chat
    const systemMessage = {
      role: "system" as const,
      content: systemPrompt,
    }

    const allMessages = [systemMessage, ...messages]

    // Save user message to database
    const userMessage = messages[messages.length - 1]
    if (userMessage.role === "user") {
      await addChatMessage(sessionId, "user", userMessage.content)
    }

    // Generate AI response
    const result = await streamText({
      model: openai(aiModel),
      messages: allMessages,
      maxTokens,
      temperature,
      onFinish: async ({ text }) => {
        // Save assistant response to database
        await addChatMessage(sessionId, "assistant", text)
      },
    })

    return result.toDataStreamResponse()
  } catch (error) {
    console.error("Chat API error:", error)
    return new Response("Internal server error", { status: 500 })
  }
}
