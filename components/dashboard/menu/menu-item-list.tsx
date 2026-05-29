'use client'

import MeatballLoader from '@/components/loaders/loader'
import { getMenuImageUrl } from '@/services/image.service'
import { supabase } from '@/utils/supabase/supabase.client'
import { useQuery } from '@tanstack/react-query'
import Image from 'next/image'
import React from 'react'

export default function MenuItemList() {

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

    if (isPending) return <div className='mt-5'><MeatballLoader /></div>
    if (error) return <p>Error al cargar</p>

    return (
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
            {data?.map((item) => (
                <div key={item.id} className='bg-white rounded-xl shadow overflow-hidden'>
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
                    <div className="p-4">
                        <p className='font-bold text-gray-800'>{item.name}</p>
                        <p className='text-orange-500 font-bold mt-1'>
                            ${item.price?.toLocaleString('es-CO')}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    )
}
