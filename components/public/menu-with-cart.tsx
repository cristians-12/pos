'use client'
import { useEffect, useState } from 'react'
import { HiOutlineShoppingCart, HiOutlineTrash, HiOutlineXMark } from 'react-icons/hi2'
import MenuProductCard from './menu-product-card'

interface MenuItem {
    id: number
    name: string
    price: number
    image_url: string | null
}

interface Props {
    items: MenuItem[]
}

export default function MenuWithCart({ items }: Props) {
    const [cart, setCart] = useState<MenuItem[]>([])
    const [open, setOpen] = useState(false)

    useEffect(() => {
        const stored = localStorage.getItem('cart')
        if (stored) {
            try { setCart(JSON.parse(stored)) } catch { }
        }
    }, [])

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart))
    }, [cart])

    const addToCart = (item: MenuItem) => {
        setCart((prev) => [...prev, item])
    }

    const removeFromCart = (index: number) => {
        setCart((prev) => prev.filter((_, i) => i !== index))
    }

    const total = cart.reduce((sum, item) => sum + Number(item.price), 0)

    return (
        <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((item) => (
                    <MenuProductCard key={item.id} item={item} onAddToCart={addToCart} />
                ))}
            </div>

            {cart.length > 0 && (
                <button
                    onClick={() => setOpen(true)}
                    className="fixed bottom-6 left-6 z-40 bg-primary-800 text-white p-4 rounded-full shadow-lg hover:bg-primary-500 transition-all hover:scale-110 cursor-pointer flex items-center gap-2"
                >
                    <HiOutlineShoppingCart className="size-6" />
                    <span className="bg-white text-primary-800 text-xs font-bold rounded-full size-5 flex items-center justify-center">
                        {cart.length}
                    </span>
                </button>
            )}

            {open && (
                <div className="fixed inset-0 z-50 flex">
                    <div
                        className="flex-1 bg-black/40"
                        onClick={() => setOpen(false)}
                    />
                    <div className="w-full max-w-md bg-white shadow-2xl flex flex-col animate-slide-in-right">
                        <div className="flex items-center justify-between p-4 border-b">
                            <h2 className="text-lg font-bold text-gray-800">Carrito</h2>
                            <button
                                onClick={() => setOpen(false)}
                                className="text-gray-400 hover:text-gray-600 cursor-pointer"
                            >
                                <HiOutlineXMark className="size-6" />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 space-y-3">
                            {cart.length === 0 ? (
                                <p className="text-gray-400 text-center py-10">Carrito vacío</p>
                            ) : (
                                cart.map((item, i) => (
                                    <div key={i} className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
                                        <div>
                                            <p className="font-semibold text-gray-800">{item.name}</p>
                                            <p className="text-primary-500 font-bold">$ {new Intl.NumberFormat('es-CO').format(Number(item.price))}</p>
                                        </div>
                                        <button
                                            onClick={() => removeFromCart(i)}
                                            className="text-gray-400 hover:text-red-500 cursor-pointer p-1"
                                        >
                                            <HiOutlineTrash className="size-5" />
                                        </button>
                                    </div>
                                ))
                            )}
                        </div>

                        {cart.length > 0 && (
                            <div className="border-t p-4 space-y-3">
                                <div className="flex justify-between text-lg font-bold text-gray-800">
                                    <span>Total</span>
                                    <span className="text-primary-500">$ {new Intl.NumberFormat('es-CO').format(total)}</span>
                                </div>
                                <button className="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-500 transition-colors cursor-pointer">
                                    Solicitar por WhatsApp
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </>
    )
}
