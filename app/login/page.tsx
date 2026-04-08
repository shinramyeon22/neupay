'use client'

import { createClient } from '@/lib/supabase/client'

export default function Login() {
  const supabase = createClient()

  const handleLogin = async () => {
    await supabase.auth.signInWithPassword({
      email: 'student@example.com',
      password: 'password',
    })
  }

  // Or magic link, signUp, etc.
}