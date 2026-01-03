import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/utils/supabase'
import { uploadImage } from '@/services/image.service'
import { createServerClient } from '@supabase/ssr'
import { createSupabaseServerClient } from '@/utils/supabase/createServerClient'





export async function GET(req: NextRequest) {
  const cookies = req.headers.get("cookie") || "";

  const access = cookies.split("; ").find(c => c.startsWith("access_token"))?.split("=")[1];
  const refresh = cookies.split("; ").find(c => c.startsWith("refresh_token"))?.split("=")[1];

  if (!access || !refresh)
    return NextResponse.json({ error: "No autorizado" }, { status: 401 })

  await supabase.auth.setSession({
    access_token: access,
    refresh_token: refresh
  })

  const { data: userData } = await supabase.auth.getUser();

  const user = userData?.user;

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
  const supabase = await createSupabaseServerClient()

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError || !user) {
    return NextResponse.json(
      { error: "No autorizado" },
      { status: 401 }
    )
  }

  const { data: existing, error: existingError } = await supabase
    .from("restaurant")
    .select("id")
    .eq("user_id", user.id)
    .maybeSingle()

  if (existingError) {
    return NextResponse.json(
      { error: existingError.message },
      { status: 400 }
    )
  }

  if (existing) {
    return NextResponse.json(
      { error: "Ya tienes un restaurante registrado" },
      { status: 400 }
    )
  }

  const formData = await req.formData()

  const name = formData.get("name") as string | null
  const description = formData.get("description") as string | null
  const address = formData.get("address") as string | null
  const phone_number = formData.get("phone_number") as string | null
  const logo = formData.get("logo") as File | null
  const cover_image = formData.get("cover_image") as File | null

  let image_url: string | null = null
  if (logo && logo.size > 0) {
    image_url = await uploadImage(
      supabase,
      logo,
      "restaurants/logos",
      user.id,
      'avatars'
    )

    if (!image_url) {
      return NextResponse.json(
        { error: "Error subiendo logo" },
        { status: 400 }
      )
    }
  }

  let cover_image_url: string | null = null
  if (cover_image && cover_image.size > 0) {
    cover_image_url = await uploadImage(
      supabase,
      cover_image,
      "restaurants/covers",
      user.id,
      'avatars'
    )

    if (!cover_image_url) {
      return NextResponse.json(
        { error: "Error subiendo portada" },
        { status: 400 }
      )
    }
  }

  const { data, error } = await supabase
    .from("restaurant")
    .insert({
      name,
      description,
      address,
      phone_number,
      image_url,
      cover_image_url,
      user_id: user.id,
    })
    .select()
    .single()

  if (error) {
    console.error("Insert error:", error)
    return NextResponse.json(
      { error: error.message },
      { status: 400 }
    )
  }


  return NextResponse.json(data, { status: 201 })
}

export async function PUT(req: NextRequest) {
  const cookies = req.headers.get("cookie") || ""

  const access = cookies.split("; ").find(c => c.startsWith("access_token="))?.split("=")[1]
  const refresh = cookies.split("; ").find(c => c.startsWith("refresh_token="))?.split("=")[1]

  if (!access || !refresh)
    return NextResponse.json({ error: "No autorizado" }, { status: 401 })

  const { supabase: supa, session, error: sessionError } = await createServerClient(access, refresh)

  if (sessionError || !supa)
    return NextResponse.json({ error: "Sesión inválida o expirada" }, { status: 401 })

  const user = session?.user
  if (!user)
    return NextResponse.json({ error: "Usuario inválido" }, { status: 401 })

  // Obtener restaurante existente
  const { data: existing } = await supa
    .from("restaurant")
    .select("*")
    .eq("user_id", user.id)
    .maybeSingle()

  if (!existing)
    return NextResponse.json({ error: "No tienes un restaurante para actualizar" }, { status: 404 })

  const formData = await req.formData()

  const name = formData.get("name")
  const description = formData.get("description")
  const address = formData.get("address")
  const phone_number = formData.get("phone_number")
  const logo = formData.get("logo") as File | null
  const cover_image = formData.get("cover_image") as File | null

  let image_url = existing.image_url
  let cover_image_url = existing.cover_image_url

  // Actualizar logo si hay nuevo
  if (logo && logo.size > 0) {
    await deleteOldImage(supa, existing.image_url)
    image_url = await uploadImage(supa, logo, "restaurants/logos", user.id, 'avatars')
    if (!image_url)
      return NextResponse.json({ error: "Error subiendo logo" }, { status: 400 })
  }

  // Actualizar portada si hay nueva
  if (cover_image && cover_image.size > 0) {
    await deleteOldImage(supa, existing.cover_image_url)
    cover_image_url = await uploadImage(supa, cover_image, "restaurants/covers", user.id, 'avatars')
    if (!cover_image_url)
      return NextResponse.json({ error: "Error subiendo portada" }, { status: 400 })
  }

  const { data, error } = await supa
    .from("restaurant")
    .update({
      name,
      description,
      address,
      phone_number,
      image_url,
      cover_image_url
    })
    .eq("id", existing.id)
    .eq("user_id", user.id)
    .select()
    .single()

  if (error) {
    console.log("Update error:", error)
    return NextResponse.json({ error: error.message }, { status: 400 })
  }

  return NextResponse.json(data, { status: 200 })
}