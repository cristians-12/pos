"use client"

import React from 'react'
import { useQuery } from '@tanstack/react-query'
import CreateRestaurantForm from '@/components/dashboard/create-restaurant-form'
import Image from 'next/image'
import MeatballLoader from '@/components/loaders/loader'
import FullScreenLoader from '@/components/loaders/fullscreen-loader'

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

    if (isLoading) return <FullScreenLoader height='90dvh' />


    return (
        <section className="p-6 min-h-[90dvh] flex flex-col items-center justify-center">


            {
                data && !error
                    ?
                    <>
                        <h1 className="text-2xl font-bold">Mi Restaurante</h1>
                        <div className="mt-4 bg-white p-4 rounded shadow flex flex-col items-center">
                            <Image className='rounded-full w-[300px] h-[300px] object-cover' width={500} height={500} src={data.image_url} alt='restaurant logo' />
                            <p className='font-bold text-2xl'>{data?.name}</p>
                            <p>{data?.address}</p>
                        </div>
                    </>
                    :
                    <CreateRestaurantForm onSubmit={createRestaurant} />
            }
        </section>
    )
}