import { userPlaceholder } from '@/assets/images';
import { RestaurantType } from '@/types/restaurant';
import Image from 'next/image';
import React from 'react';


export default function RestaurantInfo({ restaurant }: { restaurant: RestaurantType }) {
    return (
        <section>
            <div className="mt-4 bg-white p-4 rounded shadow flex flex-col items-center">
                <div className="relative w-full h-48 bg-gray-200 rounded-xl overflow-hidden group">
                    <Image
                        src={restaurant.cover_image_url || userPlaceholder}
                        alt="Portada"
                        fill
                        className="object-cover"
                    />

                </div>
                <Image
                    className='rounded-full w-[300px] h-[300px] object-cover mt-[-5%] z-30'
                    width={500}
                    height={500}
                    src={restaurant.image_url || userPlaceholder}
                    alt='restaurant logo'
                />
                <p className='font-bold text-2xl'>{restaurant?.name}</p>
                <p>{restaurant?.address}</p>
                <p>{restaurant?.phone_number}</p>
            </div>
        </section>
    );
}