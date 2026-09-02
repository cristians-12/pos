'use client'
import useLocalStorage from '@/hooks/useLocalStorage'
import { getPublicUrl } from '@/services/image.service'
import Image from 'next/image'
import { useState } from 'react'
import { HiOutlinePhoto, HiOutlineShoppingCart } from 'react-icons/hi2'

interface Props {
    item: {
        id: number
        name: string
        price: number
        image_url: string | null
    }
    onAddToCart?: (item: Props['item']) => void
}

export default function MenuProductCard({ item, onAddToCart }: Props) {
    const [added, setAdded] = useState(false)
    const { saveInStorage } = useLocalStorage()

    const handleAdd = () => {
        onAddToCart?.(item)
        setAdded(true)
        const currentCart = JSON.parse(localStorage.getItem('cart') || '[]')
        const existing = currentCart.findIndex((i: any) => i.id === item.id)
        if (existing >= 0) {
            currentCart[existing].quantity += 1
        } else {
            currentCart.push({ ...item, quantity: 1 })
        }
        saveInStorage('cart', JSON.stringify(currentCart))
    }

    return (
        <div className="bg-gray-50 rounded-xl overflow-hidden hover:shadow-md transition-shadow">
            {getPublicUrl(item.image_url, 'menu') ? (
                <Image
                    src={getPublicUrl(item.image_url, 'menu')!}
                    alt={item.name}
                    width={400}
                    height={500}
                    className="w-full md:h-64 object-cover"
                />
            ) : (
                <div className="w-full h-44 bg-gray-200 flex items-center justify-center">
                    <HiOutlinePhoto className="size-10 text-primary-500/50" />
                </div>
            )}
            <div className="p-4">
                <h3 className="font-semibold text-gray-800">{item.name}</h3>
                <p className="text-primary-500 font-bold text-lg mt-1">
                    $ {new Intl.NumberFormat('es-CO').format(Number(item.price || 0))}
                </p>
                <button
                    onClick={handleAdd}
                    className="mt-3 w-full flex items-center justify-center gap-2 bg-primary-800 text-white py-2.5 rounded-lg font-semibold hover:bg-primary-500 transition-colors cursor-pointer"
                >
                    {added ? (
                        <>Agregado ✓</>
                    ) : (
                        <><HiOutlineShoppingCart className="size-5" /> Agregar</>
                    )}
                </button>
            </div>
        </div>
    )
}
