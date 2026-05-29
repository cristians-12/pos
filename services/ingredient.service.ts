"use server";
import { createSupabaseServerClient } from "@/utils/supabase/createServerClient";

export interface CreateIngredientData {
    name: string;
    quantity: number;
    price: number;
    unit: string;
}

export const createIngredient = async (data: CreateIngredientData) => {
    console.log('[createIngredient] iniciando con data:', data)

    const supabase = await createSupabaseServerClient()

    const { data: { user }, error: userError } = await supabase.auth.getUser()

    console.log('[createIngredient] usuario obtenido:', { user, userError })

    if (userError || !user) {
        console.error('[createIngredient] error de autenticación:', userError)
        throw new Error("Usuario no autenticado")
    }

    const { data: restaurant, error: restaurantError } = await supabase
        .from('restaurant')
        .select('id')
        .eq('user_id', user.id)
        .single()

    console.log('[createIngredient] restaurante obtenido:', { restaurant, restaurantError })

    if (restaurantError) {
        console.error('[createIngredient] error al obtener restaurante:', restaurantError)
    }

    const { data: ingredient, error } = await supabase
        .from('ingredient')
        .insert({
            name: data.name,
            quantity: data.quantity,
            price: data.price,
            unit: data.unit,
            restaurant_id: restaurant?.id
        })
        .select()
        .single()

    console.log('[createIngredient] resultado insert:', { ingredient, error })

    if (error) throw error

    return ingredient
}

export interface UpdateIngredientData {
    id: number;
    name: string;
    quantity: number;
    price: number;
    unit: string;
}

export const updateIngredient = async (data: UpdateIngredientData) => {
    const supabase = await createSupabaseServerClient()

    const { error } = await supabase
        .from('ingredient')
        .update({
            name: data.name,
            quantity: data.quantity,
            price: data.price,
            unit: data.unit,
        })
        .eq('id', data.id)

    if (error) throw error
}
