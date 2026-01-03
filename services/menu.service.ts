"use server";
import { createSupabaseServerClient } from "@/utils/supabase/createServerClient";
import { cookies } from "next/headers";
import { uploadImage } from "./image.service";




export interface CreateMenuData {
    name: string;
    price: number;
    ingredients: string[];
    image: File | null;
}

export const createMenu = async (data: CreateMenuData) => {
    const supabase = await createSupabaseServerClient()

    const { data: { user }, error: userError } = await supabase.auth.getUser();

    if (userError || !user) {
        console.error("No hay sesión activa");
        throw new Error("Usuario no autenticado");
    }

    const { data: restaurant } = await supabase
        .from('restaurant')
        .select('*')
        .eq('user_id', user?.id)
        .single();

    const restaurantId = restaurant?.id;

    let image_url: string | null = null;
    if (data.image) {
        image_url = await uploadImage(
            supabase,
            data.image,
            restaurant.name,
            user.id,
            'menu'
        )
    }
    
    console.log('imagen es', image_url)

    const { data: menuData, error: menuError } = await supabase
        .from('menu_item')
        .insert({
            name: data.name,
            price: data.price,
            restaurant_id: restaurantId,
            image_url
        })
        .select()
        .single();
    if (menuError) throw menuError;



    if (data.ingredients.length > 0 && menuData) {
        const ingredientsToInsert = data.ingredients.map((ingredientId) => ({
            menu_id: menuData.id,
            ingredient_id: parseInt(ingredientId)
        }));

        const { error: ingredientsError } = await supabase
            .from('ingredient')
            .insert(ingredientsToInsert);

        if (ingredientsError) throw ingredientsError;
    }



    return menuData;
};