"use client"
import { useQuery } from '@tanstack/react-query'
import CreateRestaurantForm from '@/components/dashboard/create-restaurant-form'
import FullScreenLoader from '@/components/loaders/fullscreen-loader'
import RestaurantInfo from '@/components/dashboard/restaurant-info'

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
        <section className="min-h-[90dvh] flex flex-col">
            {
                data && !error
                    ?
                    <>
                        <RestaurantInfo restaurant={data} />
                    </>
                    :
                    <CreateRestaurantForm onSubmit={createRestaurant} />
            }
        </section>
    )
}