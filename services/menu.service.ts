import { supabase } from "@/utils/supabase";


export interface CreateMenuData {
    name: string;
    price: number;
    ingredients: string[];
}

export const createMenu = async (data: CreateMenuData) => {
    const { data: menuData, error: menuError } = await supabase
        .from('menu_item')
        .insert({
            name: data.name,
            price: data.price,
            restaurant_id:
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