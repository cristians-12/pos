'use client'

import FullScreenLoader from '@/components/loaders/fullscreen-loader'
import MeatballLoader from '@/components/loaders/loader'
import { supabase } from '@/utils/supabase'
import { useQuery } from '@tanstack/react-query'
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

  if (isPending) return <MeatballLoader/>
  if (error) return <p>Error al cargar</p>

  return (
    <div>
      {data?.map((item) => (
        <div key={item.id}>
          {item.name}
        </div>
      ))}
    </div>
  )
}