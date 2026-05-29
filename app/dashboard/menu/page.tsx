'use client'

import CreateMenuForm from '@/components/dashboard/menu/create-menu-item-form'
import MenuItemList from '@/components/dashboard/menu/menu-item-list'
import MeatballLoader from '@/components/loaders/loader'
import { supabase } from '@/utils/supabase/supabase.client'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'

export default function MenuPage() {
    const [openModal, setOpenModal] = useState(false)
    const queryClient = useQueryClient()

    const { data: ingredients, isPending } = useQuery({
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

    const handleSuccess = () => {
        setOpenModal(false)
        queryClient.invalidateQueries({ queryKey: ['menuItems'] })
    }

    return (
        <section className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Mi menú</h1>
                <button
                    onClick={() => setOpenModal(true)}
                    className="bg-primary-800 text-white px-5 py-2.5 rounded-lg font-bold cursor-pointer hover:bg-primary-500 transition-colors flex items-center gap-2"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="size-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                    Agregar platillo
                </button>
            </div>

            <MenuItemList />

            {openModal && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
                    onClick={() => setOpenModal(false)}
                >
                    <div
                        className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold text-gray-800">Agregar platillo</h2>
                            <button
                                onClick={() => setOpenModal(false)}
                                className="text-gray-400 hover:text-gray-600 cursor-pointer"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="size-6">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        {isPending ? (
                            <MeatballLoader />
                        ) : (
                            <CreateMenuForm
                                ingredients={ingredients || []}
                                onSuccess={handleSuccess}
                            />
                        )}
                    </div>
                </div>
            )}
        </section>
    )
}
