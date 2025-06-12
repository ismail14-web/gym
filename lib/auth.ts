import { supabase } from "./supabase"

export async function signIn(email: string, password: string) {
  try {
    // Get user from database
    const { data: user, error } = await supabase.from("users").select("*").eq("email", email).single()

    if (error || !user) {
      throw new Error("Invalid credentials")
    }

    // Verify password (in real app, you'd hash the password)
    // For demo purposes, we'll use simple comparison
    if (password !== "password123") {
      throw new Error("Invalid credentials")
    }

    return { user, error: null }
  } catch (error) {
    return { user: null, error: error.message }
  }
}

export async function getCurrentUser() {
  // In a real app, you'd get this from session/JWT
  return null
}
