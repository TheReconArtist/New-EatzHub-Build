"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"

export interface ChatSession {
  id: string
  user_id: string
  restaurant_id: string | null
  title: string | null
  created_at: string
  updated_at: string
  is_active: boolean
}

export interface ChatMessage {
  id: string
  session_id: string
  role: "user" | "assistant" | "system"
  content: string
  metadata: Record<string, any>
  created_at: string
}

export interface RestaurantAIConfig {
  id: string
  restaurant_id: string
  ai_model: string
  system_prompt: string | null
  max_tokens: number
  temperature: number
  is_enabled: boolean
}

export async function createChatSession(restaurantId?: string, title?: string) {
  const supabase = await createClient()

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()
  if (authError || !user) {
    throw new Error("Authentication required")
  }

  const { data: session, error } = await supabase
    .from("chat_sessions")
    .insert({
      user_id: user.id,
      restaurant_id: restaurantId || null,
      title: title || "New Chat",
    })
    .select()
    .single()

  if (error) {
    console.error("Error creating chat session:", error)
    throw new Error("Failed to create chat session")
  }

  // Track session creation
  if (restaurantId) {
    await supabase.from("chat_analytics").insert({
      session_id: session.id,
      restaurant_id: restaurantId,
      event_type: "session_start",
      event_data: { title },
    })
  }

  return session as ChatSession
}

export async function getChatSessions(restaurantId?: string) {
  const supabase = await createClient()

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()
  if (authError || !user) {
    return []
  }

  let query = supabase
    .from("chat_sessions")
    .select(`
      *,
      restaurants (
        name,
        cuisine_type
      )
    `)
    .eq("user_id", user.id)
    .eq("is_active", true)
    .order("updated_at", { ascending: false })

  if (restaurantId) {
    query = query.eq("restaurant_id", restaurantId)
  }

  const { data: sessions, error } = await query

  if (error) {
    console.error("Error fetching chat sessions:", error)
    return []
  }

  return sessions || []
}

export async function getChatMessages(sessionId: string) {
  const supabase = await createClient()

  const { data: messages, error } = await supabase
    .from("chat_messages")
    .select("*")
    .eq("session_id", sessionId)
    .order("created_at", { ascending: true })

  if (error) {
    console.error("Error fetching chat messages:", error)
    return []
  }

  return messages as ChatMessage[]
}

export async function addChatMessage(
  sessionId: string,
  role: "user" | "assistant" | "system",
  content: string,
  metadata: Record<string, any> = {},
) {
  const supabase = await createClient()

  const { data: message, error } = await supabase
    .from("chat_messages")
    .insert({
      session_id: sessionId,
      role,
      content,
      metadata,
    })
    .select()
    .single()

  if (error) {
    console.error("Error adding chat message:", error)
    throw new Error("Failed to add message")
  }

  // Update session timestamp
  await supabase.from("chat_sessions").update({ updated_at: new Date().toISOString() }).eq("id", sessionId)

  // Track message event
  const { data: session } = await supabase.from("chat_sessions").select("restaurant_id").eq("id", sessionId).single()

  if (session?.restaurant_id) {
    await supabase.from("chat_analytics").insert({
      session_id: sessionId,
      restaurant_id: session.restaurant_id,
      event_type: "message_sent",
      event_data: { role, content_length: content.length },
    })
  }

  revalidatePath("/chat")
  return message as ChatMessage
}

export async function getRestaurantAIConfig(restaurantId: string) {
  const supabase = await createClient()

  const { data: config, error } = await supabase
    .from("restaurant_ai_configs")
    .select("*")
    .eq("restaurant_id", restaurantId)
    .single()

  if (error) {
    console.error("Error fetching AI config:", error)
    return null
  }

  return config as RestaurantAIConfig
}

export async function updateRestaurantAIConfig(restaurantId: string, updates: Partial<RestaurantAIConfig>) {
  const supabase = await createClient()

  const { data: config, error } = await supabase
    .from("restaurant_ai_configs")
    .update({
      ...updates,
      updated_at: new Date().toISOString(),
    })
    .eq("restaurant_id", restaurantId)
    .select()
    .single()

  if (error) {
    console.error("Error updating AI config:", error)
    throw new Error("Failed to update AI config")
  }

  revalidatePath("/merchant/ai-config")
  return config as RestaurantAIConfig
}

export async function deleteChatSession(sessionId: string) {
  const supabase = await createClient()

  const { error } = await supabase.from("chat_sessions").update({ is_active: false }).eq("id", sessionId)

  if (error) {
    console.error("Error deleting chat session:", error)
    throw new Error("Failed to delete session")
  }

  revalidatePath("/chat")
}

export async function getChatAnalytics(restaurantId: string, days = 30) {
  const supabase = await createClient()

  const startDate = new Date()
  startDate.setDate(startDate.getDate() - days)

  const { data: analytics, error } = await supabase
    .from("chat_analytics")
    .select("*")
    .eq("restaurant_id", restaurantId)
    .gte("created_at", startDate.toISOString())
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching chat analytics:", error)
    return []
  }

  return analytics || []
}
