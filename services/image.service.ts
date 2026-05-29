import { randomUUID } from "crypto"
import { supabase } from '@/utils/supabase'

export async function uploadImage(
    supa: any,
    file: File,
    folder: string,
    userId: string,
    bucketName: string
): Promise<string> {

    const fileExt = file.name.split('.').pop()
    const fileName = `${userId}-${randomUUID()}.${fileExt}`

    const cleanFolder = folder
        .toLowerCase()
        .replace(/\s+/g, '-');

    const filePath = `${cleanFolder}/${fileName}`

    const { error } = await supa.storage
        .from(bucketName)
        .upload(filePath, file, {
            contentType: file.type,
            upsert: true,
        })

    if (error) {
        console.error("Upload error:", error)
        throw error
    }

    return filePath
}

// Función helper para eliminar imagen anterior
export async function deleteOldImage(supa: any, imageUrl: string | null) {
    if (!imageUrl) return

    const oldPath = imageUrl.split('/avatars/')[1]
    if (oldPath) {
        await supa.storage.from("avatars").remove([oldPath])
    }
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;

export const getPublicUrl = (path: string | null, bucket: string): string | null => {
    if (!path) return null;
    if (path.startsWith('http://') || path.startsWith('https://')) return path;
    return `${supabaseUrl}/storage/v1/object/public/${bucket}/${path}`;
};

export const getMenuImageUrl = (path: string, bucketName: string, width = 500) => {
    const { data } = supabase.storage
        .from(bucketName)
        .getPublicUrl(path, {
            transform: {
                width,
                quality: 75,
            },
        })

    return data.publicUrl
}