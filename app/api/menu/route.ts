import { createSupabaseServerClient } from "@/utils/supabase/createServerClient";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    const cookies = req.headers.get("cookie") || "";

    const access = cookies.split("; ").find(c => c.startsWith("access_token="))?.split("=")[1];
    const refresh = cookies.split("; ").find(c => c.startsWith("refresh_token="))?.split("=")[1];
    
    const supabase = createSupabaseServerClient();

    const {
        data: { user },
        error: authError,
    } = (await supabase).auth.getUser();

    if (!access || !refresh)
        return NextResponse.json({ error: "No autorizado" }, { status: 401 });

    try {
        const { data: menu_items } = (await supabase).from("menu_items").select('*');

        return NextResponse.json(menu_items);
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Error al obtener los ingredientes" }, { status: 500 });

    }
}

export async function POST(req: NextRequest) {

}