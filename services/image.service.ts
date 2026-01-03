import { randomUUID } from "crypto"

export async function uploadImage(
    supa: any,
    file: File,
    folder: string,
    userId: string,
    bucketName: string
): Promise<string | null> {
    const fileName = `${folder}/${userId}-${randomUUID()}`

    const { error: uploadError } = await supa.storage
        .from(bucketName)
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
export async function deleteOldImage(supa: any, imageUrl: string | null) {
    if (!imageUrl) return

    const oldPath = imageUrl.split('/avatars/')[1]
    if (oldPath) {
        await supa.storage.from("avatars").remove([oldPath])
    }
}