import { supabase } from "@/utils/supabase";


export interface CreateMenuData {
    name: string;
    price: number;
    ingredients: string[];
}

export const createMenu = async (data: CreateMenuData) => {
    const { data: { user }, error: userError } = await supabase.auth.getUser();

    if (userError || !user) {
        console.error("No hay sesión activa");
        throw new Error("Usuario no autenticado");
    }

    
    const { data: profile } = await supabase
        .from('profiles')
        .select('restaurant_id')
        .eq('id', user?.id)
        .single();

    console.log('usuario es', user);
    console.log('Perfil es', profile);

    const restaurantId = profile?.restaurant_id;

    const { data: menuData, error: menuError } = await supabase
        .from('menu_item')
        .insert({
            name: data.name,
            price: data.price,
            restaurant_id: restaurantId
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