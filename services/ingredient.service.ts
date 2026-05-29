"use server";
import { createSupabaseServerClient } from "@/utils/supabase/createServerClient";

export interface CreateIngredientData {
    name: string;
    quantity: number;
    price: number;
}

export const createIngredient = async (data: CreateIngredientData) => {
    const supabase = await createSupabaseServerClient()

    const { data: { user }, error: userError } = await supabase.auth.getUser()

    if (userError || !user) {
        throw new Error("Usuario no autenticado")
    }

    const { data: restaurant } = await supabase
        .from('restaurant')
        .select('id')
        .eq('user_id', user.id)
        .single()

    const { data: ingredient, error } = await supabase
        .from('ingredient')
        .insert({
            name: data.name,
            quantity: data.quantity,
            price: data.price,
            restaurant_id: restaurant?.id
        })
        .select()
        .single()

    if (error) throw error

    return ingredient
}
