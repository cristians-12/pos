import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/utils/supabase'
import { randomUUID } from 'crypto'
import { createServerClient } from '@/utils/supabase/createServerClient'

// Función helper para subir imágenes
async function uploadImage(
  supa: any, 
  file: File, 
  folder: string, 
  userId: string
): Promise<string | null> {
  const fileName = `${folder}/${userId}-${randomUUID()}`

  const { error: uploadError } = await supa.storage
    .from("avatars")
    .upload(fileName, file, {
      contentType: file.type,
      upsert: true
    })

  if (uploadError) {
    console.log("Upload error:", uploadError)
    return null
  }

  const { data: urlData } = supa.storage
    .from("avatars")
    .getPublicUrl(fileName)

  return urlData.publicUrl
}

// Función helper para eliminar imagen anterior
async function deleteOldImage(supa: any, imageUrl: string | null) {
  if (!imageUrl) return

  const oldPath = imageUrl.split('/avatars/')[1]
  if (oldPath) {
    await supa.storage.from("avatars").remove([oldPath])
  }
}

export async function GET(req: NextRequest) {
  const cookies = req.headers.get("cookie") || "";

  const access = cookies.split("; ").find(c => c.startsWith("access_token="))?.split("=")[1];
  const refresh = cookies.split("; ").find(c => c.startsWith("refresh_token="))?.split("=")[1];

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

  // Verificar si ya existe
  const { data: existing } = await supa
    .from("restaurant")
    .select("*")
    .eq("user_id", user.id)
    .maybeSingle()

  if (existing)
    return NextResponse.json({ error: "Ya tienes un restaurante registrado" }, { status: 400 })

  const formData = await req.formData()

  const name = formData.get("name")
  const description = formData.get("description")
  const address = formData.get("address")
  const phone_number = formData.get("phone_number")
  const logo = formData.get("logo") as File | null
  const cover_image = formData.get("cover_image") as File | null

  // Subir logo
  let image_url = null
  if (logo && logo.size > 0) {
    image_url = await uploadImage(supa, logo, "restaurants/logos", user.id)
    if (!image_url)
      return NextResponse.json({ error: "Error subiendo logo" }, { status: 400 })
  }

  // Subir portada
  let cover_image_url = null
  if (cover_image && cover_image.size > 0) {
    cover_image_url = await uploadImage(supa, cover_image, "restaurants/covers", user.id)
    if (!cover_image_url)
      return NextResponse.json({ error: "Error subiendo portada" }, { status: 400 })
  }

  const { data, error } = await supa
    .from("restaurant")
    .insert({
      name,
      description,
      address,
      phone_number,
      image_url,
      cover_image_url,
      user_id: user.id
    })
    .select()
    .single()

  if (error) {
    console.log("Insert error:", error)
    return NextResponse.json({ error: error.message }, { status: 400 })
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
    image_url = await uploadImage(supa, logo, "restaurants/logos", user.id)
    if (!image_url)
      return NextResponse.json({ error: "Error subiendo logo" }, { status: 400 })
  }

  // Actualizar portada si hay nueva
  if (cover_image && cover_image.size > 0) {
    await deleteOldImage(supa, existing.cover_image_url)
    cover_image_url = await uploadImage(supa, cover_image, "restaurants/covers", user.id)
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