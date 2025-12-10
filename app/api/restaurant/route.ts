import { NextResponse } from 'next/server'
import { supabase } from '@/utils/supabase'
import { randomUUID } from 'crypto'
import { createServerClient } from '@/utils/supabase/createServerClient'

export async function GET(req) {

    const cookies = req.headers.get("cookie") || ""

    const access = cookies.split("; ").find(c => c.startsWith("access_token="))?.split("=")[1]
    const refresh = cookies.split("; ").find(c => c.startsWith("refresh_token="))?.split("=")[1]

    if (!access || !refresh)
        return NextResponse.json({ error: "No autorizado" }, { status: 401 })

    await supabase.auth.setSession({
        access_token: access,
        refresh_token: refresh
    })

    const { data: userData } = await supabase.auth.getUser()
    const user = userData?.user

    if (!user)
        return NextResponse.json({ error: "Usuario inválido" }, { status: 401 })

    const { data: restaurant, error } = await supabase
        .from("restaurant")
        .select("*")
        .eq("user_id", user.id)
        .maybeSingle()

    if (error)
        return NextResponse.json({ error: error.message }, { status: 400 })

    return NextResponse.json(restaurant)
}



export async function POST(req) {
    const cookies = req.headers.get("cookie") || ""

    const access = cookies.split("; ").find(c => c.startsWith("access_token="))?.split("=")[1]
    const refresh = cookies.split("; ").find(c => c.startsWith("refresh_token="))?.split("=")[1]

    if (!access || !refresh)
        return NextResponse.json({ error: "No autorizado" }, { status: 401 });

    const supa = createServerClient(access);

    console.log("ACCESS TOKEN:", access)
    console.log("AUTH HEADER REAL:", supa.headers)

    const { data: userData } = await supa.auth.getUser();

    // console.log('usuario es', supa.auth);

    const user = userData?.user

    if (!user)
        return NextResponse.json({ error: "Usuario inválido" }, { status: 401 })

    const formData = await req.formData()

    const name = formData.get("name")
    const description = formData.get("description")
    const address = formData.get("address")
    const image = formData.get("image")

    const { data: existing } = await supa
        .from("restaurant")
        .select("*")
        .eq("user_id", user.id)
        .maybeSingle()

    let image_url = existing?.image_url ?? null

    if (image) {
        const fileName = `restaurants/${user.id}-${randomUUID()}`

        const { error: uploadError } = await supa.storage
            .from("avatars")
            .upload(fileName, image, {
                contentType: image.type,
                upsert: true
            })

        if (uploadError)
            return NextResponse.json({ error: uploadError.message }, { status: 400 })

        const { data: urlData } = supa.storage
            .from("avatars")
            .getPublicUrl(fileName)

        image_url = urlData.publicUrl
    }

    const { data, error } = await supa
        .from("restaurant")
        .insert({
            name,
            description,
            address,
            image_url,
            user_id: user.id
        })

    if (error)
        return NextResponse.json({ error: error.message }, { status: 400 })

    return NextResponse.json(data, { status: 201 })
}