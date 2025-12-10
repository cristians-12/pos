"use client"

import React from 'react'
import { useQuery } from '@tanstack/react-query'
import CreateRestaurantForm from '@/components/dashboard/create-restaurant-form'

export default function Page() {

    const { data, error, isLoading } = useQuery({
        queryKey: ['restaurant'],
        queryFn: async () => {
            const res = await fetch('/api/restaurant')
            if (!res.ok) throw new Error('Error al obtener restaurante')
            return res.json()
        }
    })

    async function createRestaurant(formData) {
        const res = await fetch('/api/restaurant', {
            method: 'POST',
            body: formData
        })

        const data = await res.json()
        console.log(data)
    }

    if (isLoading) return <p>Cargando...</p>


    return (
        <section className="p-6">


            {
                data && !error
                    ?
                    <>
                        <h1 className="text-2xl font-bold">Mi Restaurante</h1>
                        <div className="mt-4 bg-white p-4 rounded shadow">
                            <p><strong>Nombre:</strong> {data?.name}</p>
                            <p><strong>Dirección:</strong> {data?.address}</p>
                            <p><strong>ID:</strong> {data?.id}</p>
                        </div>
                    </>
                    :
                    <CreateRestaurantForm onSubmit={createRestaurant} />
            }
        </section>
    )
}