import { supabase } from "@/utils/supabase";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    const cookies = req.headers.get("cookie") || "";

    const access = cookies.split("; ").find(c => c.startsWith("access_token="))?.split("=")[1];
    const refresh = cookies.split("; ").find(c => c.startsWith("refresh_token="))?.split("=")[1];

    if (!access || !refresh)
        return NextResponse.json({ error: "No autorizado" }, { status: 401 });

    try {
        const { data:ingredients } = await supabase
            .from('ingredient')
            .select("*");

        return NextResponse.json(ingredients);
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Error al obtener los ingredientes" }, { status: 500 });

    }
}

export async function POST(req:NextRequest){
    
}