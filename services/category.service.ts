"use server";
import { createSupabaseServerClient } from "@/utils/supabase/createServerClient";

export const createCategory = async (name: string) => {
    const supabase = await createSupabaseServerClient()

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) throw new Error("Usuario no autenticado")

    const { data: restaurant } = await supabase
        .from('restaurant')
        .select('id')
        .eq('user_id', user.id)
        .single()

    const { error } = await supabase
        .from('categories')
        .insert({ name, restaurant_id: restaurant?.id })

    if (error) throw error
}

export const updateCategory = async (id: number, name: string) => {
    const supabase = await createSupabaseServerClient()

    const { error } = await supabase
        .from('categories')
        .update({ name })
        .eq('id', id)

    if (error) throw error
}

export const deleteCategory = async (id: number) => {
    const supabase = await createSupabaseServerClient()

    const { error } = await supabase
        .from('categories')
        .delete()
        .eq('id', id)

    if (error) throw error
}
