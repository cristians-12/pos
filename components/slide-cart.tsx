'use client'
import useLocalStorage from '@/hooks/useLocalStorage';
import React, { useEffect, useState } from 'react';
import { HiOutlineXMark } from 'react-icons/hi2';
import CartCard from './cart/cart-card';

interface Props {
    onClose: () => void
}

export default function SliderCart({ onClose }: Props) {
    const { getFromStorage, saveInStorage } = useLocalStorage();
    const [items, setItems] = useState<any[]>([])

    useEffect(() => {
        const stored = getFromStorage('cart')
        console.log(stored)
        if (stored) {
            try { setItems(JSON.parse(stored)) } catch { }
        }
    }, [])

    const removeFromCart = (id: number) => {
        const updated = items.filter((item) => item.id !== id)
        setItems(updated)
        saveInStorage('cart', JSON.stringify(updated))
    }

    const updateQuantity = (id: number, delta: number) => {
        const updated = items
            .map((item) =>
                item.id === id
                    ? { ...item, quantity: Math.max(1, (item.quantity || 1) + delta) }
                    : item
            )
            .filter((item) => item.quantity > 0)
        setItems(updated)
        saveInStorage('cart', JSON.stringify(updated))
    }

    const total = items.reduce((sum: number, item: any) => sum + Number(item.price) * (item.quantity || 1), 0)

    return (
        <div className="fixed inset-0 z-50 flex">
            <div className="flex-1 bg-black/40" onClick={onClose} />
            <div className="w-full max-w-md bg-primary-500 shadow-2xl flex flex-col animate-slide-in-right">
                <div className="flex items-center justify-between p-4 border-b bg-white">
                    <h2 className="text-lg font-bold text-gray-800">Carrito</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 cursor-pointer">
                        <HiOutlineXMark className="size-6" />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                    {items.length === 0 ? (
                        <p className="text-gray-400 text-center py-10">Carrito vacío</p>
                    ) : (
                        items.map((item: any) => (
                            <CartCard key={item.id} item={item} onRemove={removeFromCart} onUpdateQuantity={updateQuantity} />
                        ))
                    )}
                </div>

                {items.length > 0 && (
                    <div className="border-t p-4 space-y-3">
                        <div className="flex justify-between text-lg font-bold text-gray-800">
                            <span className="text-white">Total</span>
                            <span className="text-white">${total.toLocaleString('es-CO')}</span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}