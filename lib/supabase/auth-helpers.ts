"use client"

import { useEffect, useRef } from "react"
import { supabaseBrowser } from "./client"
import type { AuthChangeEvent, Session } from "@supabase/supabase-js"

/**
 * Safe hook for listening to auth state changes
 *
 * Best practices:
 * - Automatically unsubscribes on unmount
 * - Callback runs asynchronously to avoid blocking auth refresh
 * - Does not call Supabase methods synchronously inside the callback
 */
export function useAuthStateChange(
  callback: (event: AuthChangeEvent, session: Session | null) => void | Promise<void>,
) {
  const callbackRef = useRef(callback)

  // Keep callback ref up to date
  useEffect(() => {
    callbackRef.current = callback
  }, [callback])

  useEffect(() => {
    console.log("[v0] Setting up auth state listener")

    // Subscribe to auth changes
    const {
      data: { subscription },
    } = supabaseBrowser.auth.onAuthStateChange((event, session) => {
      console.log("[v0] Auth state changed:", event)

      // Schedule callback asynchronously to avoid blocking auth refresh
      // This prevents reentrancy issues and lockups
      setTimeout(() => {
        callbackRef.current(event, session)
      }, 0)
    })

    // Cleanup: unsubscribe on unmount
    return () => {
      console.log("[v0] Cleaning up auth state listener")
      subscription.unsubscribe()
    }
  }, []) // Empty deps - only set up once

  return null
}
