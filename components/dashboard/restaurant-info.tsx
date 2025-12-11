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
                    className='rounded-full md:w-[20%] md:h-[20%] w-[50%] h-[50%] object-cover md:mt-[-10%] mt-[-30%] z-30 border-[6px] border-gray-200'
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