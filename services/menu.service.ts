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

export const deleteMenu = async (id: number) => {
    const supabase = await createSupabaseServerClient()

    const { data: { user }, error: userError } = await supabase.auth.getUser();

    if (userError || !user) {
        throw new Error("Usuario no autenticado");
    }

    const { data: item } = await supabase
        .from('menu_item')
        .select('image_url')
        .eq('id', id)
        .single()

    if (item?.image_url) {
        const { error: storageError } = await supabase.storage
            .from('menu')
            .remove([item.image_url])

        if (storageError) {
            console.error("Error al eliminar imagen del storage:", storageError)
        }
    }

    const { error } = await supabase
        .from('menu_item')
        .delete()
        .eq('id', id)

    if (error) throw error
};

export interface UpdateMenuData {
    id: number;
    name: string;
    price: number;
    ingredients: string[];
    image: File | null;
}

export const updateMenu = async (data: UpdateMenuData) => {
    const supabase = await createSupabaseServerClient()

    const { data: { user }, error: userError } = await supabase.auth.getUser();

    if (userError || !user) {
        throw new Error("Usuario no autenticado");
    }

    const { data: restaurant } = await supabase
        .from('restaurant')
        .select('*')
        .eq('user_id', user?.id)
        .single();

    let image_url: string | null = undefined as any;

    if (data.image) {
        image_url = await uploadImage(
            supabase,
            data.image,
            restaurant.name,
            user.id,
            'menu'
        )
    }

    const updateFields: any = {
        name: data.name,
        price: data.price,
    }

    if (image_url) {
        updateFields.image_url = image_url
    }

    const { data: menuData, error: menuError } = await supabase
        .from('menu_item')
        .update(updateFields)
        .eq('id', data.id)
        .select()
        .single();

    if (menuError) throw menuError;

    if (data.ingredients.length > 0) {
        await supabase
            .from('ingredient')
            .delete()
            .eq('menu_id', data.id)

        data.ingredients.forEach(async (ingredientId) => {
            const { error: ingredientsError } = await supabase
                .from('menu_item_ingredient')
                .insert({
                    menu_item_id: menuData.id,
                    ingredient_id: parseInt(ingredientId)
                })
            if (ingredientsError) throw ingredientsError;
        })

    }

    return menuData;
};