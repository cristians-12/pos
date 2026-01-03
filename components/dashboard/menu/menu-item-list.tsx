'use client'

import FullScreenLoader from '@/components/loaders/fullscreen-loader'
import MeatballLoader from '@/components/loaders/loader'
import { getMenuImageUrl } from '@/services/image.service'
import { supabase } from '@/utils/supabase'
import { useQuery } from '@tanstack/react-query'
import Image from 'next/image'
import React from 'react'

export default function MenuItemList() {

    const fetchMenuItems = async () => {
        const { data, error } = await supabase
            .from('menu_item')
            .select('*')
            .eq('restaurant_id', 5)
        if (error) {
            throw error
        }
        return data
    }

    const { data, isPending, error } = useQuery({
        queryKey: ['menuItems'],
        queryFn: fetchMenuItems,
    })

    if (isPending) return <div className='mt-5'><MeatballLoader /></div>
    if (error) return <p>Error al cargar</p>

    return (
        <div className='mt-5 flex gap-10 flex-wrap'>
            {data?.map((item) => (
                <div className='flex flex-col items-center ' key={item.id}>
                    {item.image_url && (
                        <Image
                            src={getMenuImageUrl(item.image_url, 'menu')}
                            alt={item.name}
                            width={300}
                            height={200}
                            className="rounded-lg h-80 w-80 object-cover"
                        />
                    )}
                    <p className='font-bold'>{item.name}</p>
                    <p>
                        ${item.price.toLocaleString('es-CO')}
                    </p>
                </div>
            ))}
        </div>
    )
}