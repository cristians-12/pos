'use client'

import MeatballLoader from '@/components/loaders/loader'
import { getMenuImageUrl } from '@/services/image.service'
import { deleteMenu } from '@/services/menu.service'
import { supabase } from '@/utils/supabase/supabase.client'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import Image from 'next/image'
import React, { useState } from 'react'
import EditMenuForm from './edit-menu-item-form'
import ModalDeleteMenuItem from './modal-delete-menu-item'

export default function MenuItemList() {
    const [editingItem, setEditingItem] = useState<any | null>(null)
    const [deletingItem, setDeletingItem] = useState<any | null>(null)
    const [deleting, setDeleting] = useState(false)
    const queryClient = useQueryClient()

    const { data, isPending, error } = useQuery({
        queryKey: ['menuItems'],
        queryFn: async () => {
            const { data: { user } } = await supabase.auth.getUser()

            const { data: restaurant } = await supabase
                .from('restaurant')
                .select('id')
                .eq('user_id', user?.id)
                .single()

            const { data, error } = await supabase
                .from('menu_item')
                .select('*')
                .eq('restaurant_id', restaurant?.id)
                .order('id', { ascending: false })

            if (error) throw error
            return data
        }
    })

    const { data: ingredients } = useQuery({
        queryKey: ['ingredients'],
        queryFn: async () => {
            const { data: { user } } = await supabase.auth.getUser()

            const { data: restaurant } = await supabase
                .from('restaurant')
                .select('id')
                .eq('user_id', user?.id)
                .single()

            const { data } = await supabase
                .from('ingredient')
                .select('id, name')
                .eq('restaurant_id', restaurant?.id)
                .order('name')

            return (data || []).map((i) => ({ ...i, menu_item_id: 0 }))
        }
    })

    const handleEditSuccess = () => {
        setEditingItem(null)
        queryClient.invalidateQueries({ queryKey: ['menuItems'] })
    }

    const handleDelete = async () => {
        if (!deletingItem) return
        setDeleting(true)
        try {
            await deleteMenu(deletingItem.id)
            queryClient.invalidateQueries({ queryKey: ['menuItems'] })
            setDeletingItem(null)
        } catch (e) {
            console.error(e)
        } finally {
            setDeleting(false)
        }
    }

    if (isPending) return <div className='mt-5'><MeatballLoader /></div>
    if (error) return <p>Error al cargar</p>

    return (
        <>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
                {data?.map((item) => (
                    <div key={item.id} className='bg-white rounded-xl shadow overflow-hidden group'>
                        <div className="relative">
                            {item.image_url ? (
                                <Image
                                    src={getMenuImageUrl(item.image_url, 'menu')}
                                    alt={item.name}
                                    width={400}
                                    height={300}
                                    className="w-full h-52 object-cover"
                                />
                            ) : (
                                <div className="w-full h-52 bg-gray-100 flex items-center justify-center text-gray-400">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-12">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8.25v-1.5m0 1.5c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.871c1.355 0 2.697.056 4.024.166C17.155 8.51 18 9.473 18 10.608v2.513M15 8.25v-1.5m-6 1.5v-1.5m12 9.75-4.5-6.75h-9L3 18.75m18 0v.75a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 19.5v-.75m18 0h-18" />
                                    </svg>
                                </div>
                            )}
                            <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button
                                    onClick={() => setEditingItem(item)}
                                    className="bg-white/90 rounded-full p-2 shadow hover:bg-white cursor-pointer"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4 text-gray-600">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                                    </svg>
                                </button>
                                <button
                                    onClick={() => setDeletingItem(item)}
                                    className="bg-white/90 rounded-full p-2 shadow hover:bg-red-50 cursor-pointer"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4 text-red-500">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                        <div className="p-4">
                            <p className='font-bold text-gray-800'>{item.name}</p>
                            <p className='text-primary-500 font-bold mt-1'>
                                ${item.price?.toLocaleString('es-CO')}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {editingItem && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
                    onClick={() => setEditingItem(null)}
                >
                    <div
                        className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold text-gray-800">Editar platillo</h2>
                            <button
                                onClick={() => setEditingItem(null)}
                                className="text-gray-400 hover:text-gray-600 cursor-pointer"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="size-6">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        <EditMenuForm
                            item={editingItem}
                            ingredients={ingredients || []}
                            onSuccess={handleEditSuccess}
                        />
                    </div>
                </div>
            )}

            {deletingItem && (
                <ModalDeleteMenuItem
                    itemName={deletingItem.name}
                    deleting={deleting}
                    onConfirm={handleDelete}
                    onCancel={() => setDeletingItem(null)}
                />
            )}
        </>
    )
}
