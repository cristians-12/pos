import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/utils/supabase'
import { randomUUID } from 'crypto'
import { createServerClient } from '@/utils/supabase/createServerClient'

export async function GET(req: NextRequest) {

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



export async function POST(req: NextRequest) {
    const cookies = req.headers.get("cookie") || ""

    const access = cookies.split("; ").find(c => c.startsWith("access_token="))?.split("=")[1]
    const refresh = cookies.split("; ").find(c => c.startsWith("refresh_token="))?.split("=")[1]

    if (!access || !refresh)
        return NextResponse.json({ error: "No autorizado" }, { status: 401 });


    const { supabase: supa, session, error: sessionError } = await createServerClient(access, refresh)

    if (sessionError || !supa) {
        return NextResponse.json({ error: "Sesión inválida o expirada" }, { status: 401 })
    }

    const user = session?.user

    if (!user)
        return NextResponse.json({ error: "Usuario inválido" }, { status: 401 })

    const formData = await req.formData()

    const name = formData.get("name")
    const description = formData.get("description")
    const address = formData.get("address")
    const image = formData.get("image")
    const phone_number = formData.get("phone_number");


    const { data: existing } = await supa
        .from("restaurant")
        .select("*")
        .eq("user_id", user.id)
        .maybeSingle()

    if (existing) {
        return NextResponse.json(
            { error: "Ya tienes un restaurante registrado" },
            { status: 400 }
        )
    }

    let image_url = null

    if (image) {
        const fileName = `restaurants/${user.id}-${randomUUID()}`

        const { error: uploadError } = await supa.storage
            .from("avatars")
            .upload(fileName, image, {
                contentType: image.type,
                upsert: true
            })

        if (uploadError) {
            console.log("Upload error:", uploadError)
            return NextResponse.json({ error: uploadError.message }, { status: 400 })
        }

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
            user_id: user.id,
            phone_number
        })
        .select()
        .single()

    if (error) {
        console.log("Insert error:", error)
        return NextResponse.json({ error: error.message }, { status: 400 })
    }

    const response = NextResponse.json(data, { status: 201 })

    if (session && session.access_token !== access) {
        response.cookies.set('access_token', session.access_token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 60 * 60 * 24 * 7
        })
        response.cookies.set('refresh_token', session.refresh_token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 60 * 60 * 24 * 7
        })
    }

    return response
}

export async function PUT(req: NextRequest) {
    const cookies = req.headers.get("cookie") || ""

    const access = cookies.split("; ").find(c => c.startsWith("access_token="))?.split("=")[1]
    const refresh = cookies.split("; ").find(c => c.startsWith("refresh_token="))?.split("=")[1]

    if (!access || !refresh)
        return NextResponse.json({ error: "No autorizado" }, { status: 401 });

    const { supabase: supa, session, error: sessionError } = await createServerClient(access, refresh)

    if (sessionError || !supa) {
        return NextResponse.json({ error: "Sesión inválida o expirada" }, { status: 401 })
    }

    const user = session?.user

    if (!user)
        return NextResponse.json({ error: "Usuario inválido" }, { status: 401 })

    const formData = await req.formData()

    const name = formData.get("name")
    const description = formData.get("description")
    const address = formData.get("address")
    const image = formData.get("image") as File | null

    const { data: existing } = await supa
        .from("restaurant")
        .select("*")
        .eq("user_id", user.id)
        .maybeSingle()

    if (!existing) {
        return NextResponse.json(
            { error: "No tienes un restaurante para actualizar" },
            { status: 404 }
        )
    }

    let image_url = existing.image_url

    if (image && image.size > 0) {
        if (existing.image_url) {
            const oldPath = existing.image_url.split('/avatars/')[1]

            if (oldPath) {
                const { error: deleteError } = await supa.storage
                    .from("avatars")
                    .remove([oldPath])

                if (deleteError) {
                    console.log("Error eliminando imagen anterior:", deleteError)
                }
            }
        }

        const fileName = `restaurants/${user.id}-${randomUUID()}`

        const { error: uploadError } = await supa.storage
            .from("avatars")
            .upload(fileName, image, {
                contentType: image.type,
                upsert: true
            })

        if (uploadError) {
            console.log("Upload error:", uploadError)
            return NextResponse.json({ error: uploadError.message }, { status: 400 })
        }

        const { data: urlData } = supa.storage
            .from("avatars")
            .getPublicUrl(fileName)

        image_url = urlData.publicUrl
    }

    const { data, error } = await supa
        .from("restaurant")
        .update({
            name,
            description,
            address,
            image_url,
        })
        .eq("id", existing.id)
        .eq("user_id", user.id)
        .select()
        .single()

    if (error) {
        console.log("Update error:", error)
        return NextResponse.json({ error: error.message }, { status: 400 })
    }


    const response = NextResponse.json(data, { status: 200 })

    if (session && session.access_token !== access) {
        response.cookies.set('access_token', session.access_token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 60 * 60 * 24 * 7
        })
        response.cookies.set('refresh_token', session.refresh_token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 60 * 60 * 24 * 7
        })
    }

    return response
}