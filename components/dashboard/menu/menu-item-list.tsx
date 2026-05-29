'use client'

import MeatballLoader from '@/components/loaders/loader'
import { deleteMenu } from '@/services/menu.service'
import { supabase } from '@/utils/supabase/supabase.client'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import React, { useState } from 'react'
import EditMenuForm from './edit-menu-item-form'
import MenuItemCard from './menu-item-card'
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
                .select(`
                            *,
                            menu_item_ingredient(
                                ingredient:ingredient!fk_menu_item_ingredient_to_ingredient(
                                    id,
                                    name,
                                    price
                                )
                            )
                        `)
                .eq('restaurant_id', restaurant?.id)
                .order('id', { ascending: false })
            console.log('menu items', data)
            if (error) throw error
            return (data || []).map((item: any) => ({
                ...item,
                ingredient_ids: (item.menu_item_ingredient || []).map(
                    (pivot: any) => pivot.ingredient?.id
                ),
                ingredients: (item.menu_item_ingredient || []).map(
                    (pivot: any) => pivot.ingredient
                ),
            }))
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
                .order('name');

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
                    <MenuItemCard
                        key={item.id}
                        item={item}
                        onEdit={setEditingItem}
                        onDelete={setDeletingItem}
                    />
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
