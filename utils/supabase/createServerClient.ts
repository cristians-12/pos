import { createClient } from '@supabase/supabase-js'

export const createServerClient = (access) => {
    return createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!!,
        process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY!!,
        {
            auth: {
                persistSession: false,
                detectSessionInUrl: false
            },
            global: {
                headers: {
                    Authorization: `Bearer ${access}`
                }
            }
        }
    )
}