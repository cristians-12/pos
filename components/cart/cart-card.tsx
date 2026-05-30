'use client'
import { getPublicUrl } from '@/services/image.service'

import { HiOutlineTrash } from 'react-icons/hi2'

interface Props {
    item: {
        id: number
        name: string
        price: number
        image_url?: string | null
    }
    onRemove: (id: number) => void
}

export default function CartCard({ item, onRemove }: Props) {
    const imageUrl = getPublicUrl(item.image_url ?? null, 'menu')
    return (
        <div className="flex items-center justify-between bg-white rounded-lg p-3 shadow-sm">
            <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gray-200 rounded-lg overflow-hidden shrink-0">
                    {imageUrl && (
                        <img
                            src={imageUrl}
                            alt={item.name}
                            className="object-cover w-full h-full"
                        />
                    )}
                </div>
                <div>
                    <p className="font-semibold text-gray-800 text-sm">{item.name}</p>
                    <p className="text-primary-500 font-bold text-sm">${Number(item.price).toLocaleString('es-CO')}</p>
                </div>
            </div>
            <button
                onClick={() => onRemove(item.id)}
                className="text-gray-400 hover:text-red-500 cursor-pointer p-1"
            >
                <HiOutlineTrash className="size-5" />
            </button>
        </div>
    )
}