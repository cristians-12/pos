'use client'
import { getPublicUrl } from '@/services/image.service'
import { HiOutlineMinus, HiOutlinePlus, HiOutlineTrash } from 'react-icons/hi2'

interface Props {
    item: {
        id: number
        name: string
        price: number
        image_url?: string | null
        quantity: number
    }
    onRemove: (id: number) => void
    onUpdateQuantity: (id: number, delta: number) => void
}

export default function CartCard({ item, onRemove, onUpdateQuantity }: Props) {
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
                    <p className="text-primary-500 font-bold text-sm">$ {new Intl.NumberFormat('es-CO').format(Number(item.price * item.quantity))}</p>
                </div>
            </div>
            <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
                    <button
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="text-gray-500 hover:text-gray-800 cursor-pointer p-0.5"
                    >
                        <HiOutlineMinus className="size-4" />
                    </button>
                    <span className="text-sm font-semibold text-gray-800 w-6 text-center">{item.quantity}</span>
                    <button
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="text-gray-500 hover:text-gray-800 cursor-pointer p-0.5"
                    >
                        <HiOutlinePlus className="size-4" />
                    </button>
                </div>
                <button
                    onClick={() => onRemove(item.id)}
                    className="text-gray-400 hover:text-red-500 cursor-pointer p-1"
                >
                    <HiOutlineTrash className="size-5" />
                </button>
            </div>
        </div>
    )
}