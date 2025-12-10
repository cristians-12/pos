// utils/supabase/createServerClient.js
import { createClient } from '@supabase/supabase-js'

export const createServerClient = async (access, refresh) => {
    const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL,
        process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY,
        {
            auth: {
                persistSession: false,
                detectSessionInUrl: false,
                autoRefreshToken: false
            }
        }
    )

    const { data, error } = await supabase.auth.setSession({
        access_token: access,
        refresh_token: refresh
    })

    if (error) {
        console.log("Error setting session:", error)
        return { supabase: null, error }
    }

    return { supabase, session: data.session, error: null }
}