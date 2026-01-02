'use server'
import { supabase } from "@/utils/supabase";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const logOut = async () => {

    const { error } = await supabase.auth.signOut();

    if (!error) {
        const cookieStore = await cookies();
        cookieStore.delete('access_token');
        cookieStore.delete('refresh_token');

        redirect('/auth/login');
    } else {
        console.error('Error:', error.message);
    }
}