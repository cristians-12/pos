"use client"

import CreateIngredientForm from "@/components/dashboard/ingredients/create-ingredient-form"
import EditIngredientForm from "@/components/dashboard/ingredients/edit-ingredient-form"
import IngredientCard from "@/components/dashboard/ingredients/ingredient-card"
import MeatballLoader from "@/components/loaders/loader"
import { supabase } from "@/utils/supabase/supabase.client"
import { useQuery, useQueryClient } from "@tanstack/react-query"
import { useState } from "react"

interface Ingredient {
    id: number
    name: string
    quantity: number
    price: number
    unit: string
}

export default function IngredientsPage() {
    const [openCreateModal, setOpenCreateModal] = useState(false)
    const [editingIngredient, setEditingIngredient] = useState<Ingredient | null>(null)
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
                .select('*')
                .eq('restaurant_id', restaurant?.id)
                .order('id', { ascending: false })

            return (data as Ingredient[]) || []
        }
    })

    const handleCreateSuccess = () => {
        setOpenCreateModal(false)
        queryClient.invalidateQueries({ queryKey: ['ingredients'] })
    }

    const handleEditSuccess = () => {
        setEditingIngredient(null)
        queryClient.invalidateQueries({ queryKey: ['ingredients'] })
    }

    return (
        <section className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Mis ingredientes</h1>
                <button
                    onClick={() => setOpenCreateModal(true)}
                    className="bg-primary-800 text-white px-5 py-2.5 rounded-lg font-bold cursor-pointer hover:bg-primary-500 transition-colors flex items-center gap-2"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="size-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                    Agregar ingrediente
                </button>
            </div>

            {isPending ? (
                <MeatballLoader />
            ) : ingredients && ingredients.length > 0 ? (
                <div className="grid gap-4">
                    {ingredients.map((item) => (
                        <IngredientCard
                            key={item.id}
                            item={item}
                            onEdit={setEditingIngredient}
                            onDelete={(item) => {
                                if (confirm(`¿Eliminar "${item.name}"?`)) {
                                    // delete logic
                                }
                            }}
                        />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 text-gray-400">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-16 mx-auto mb-3">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 0 0 3 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 0 0 5.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 0 0 9.568 3Z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6Z" />
                    </svg>
                    <p className="text-lg">No tienes ingredientes registrados</p>
                    <button
                        onClick={() => setOpenCreateModal(true)}
                        className="text-primary-500 hover:underline mt-2 cursor-pointer"
                    >
                        Agregar primer ingrediente
                    </button>
                </div>
            )}

            {openCreateModal && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
                    onClick={() => setOpenCreateModal(false)}
                >
                    <div
                        className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md mx-4"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold text-gray-800">Agregar ingrediente</h2>
                            <button
                                onClick={() => setOpenCreateModal(false)}
                                className="text-gray-400 hover:text-gray-600 cursor-pointer"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="size-6">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        <CreateIngredientForm onSuccess={handleCreateSuccess} />
                    </div>
                </div>
            )}

            {editingIngredient && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
                    onClick={() => setEditingIngredient(null)}
                >
                    <div
                        className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md mx-4"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold text-gray-800">Editar ingrediente</h2>
                            <button
                                onClick={() => setEditingIngredient(null)}
                                className="text-gray-400 hover:text-gray-600 cursor-pointer"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="size-6">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        <EditIngredientForm
                            item={editingIngredient}
                            onSuccess={handleEditSuccess}
                        />
                    </div>
                </div>
            )}
        </section>
    )
}
