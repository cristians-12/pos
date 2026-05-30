"use client"

import React, { useState } from 'react';
import { HiShoppingCart } from 'react-icons/hi2';
import SliderCart from '../slide-cart';

export default function CartContainer() {

    const [showSlider, setShowSlider] = useState<boolean>(false);

    return (
        <>
            <div onClick={() => setShowSlider(true)} className='fixed bottom-25 z-30 rounded-full right-6 p-4 cursor-pointer bg-primary-500 hover:scale-110 transition-all'>
                <HiShoppingCart fill="white" size={30} />

            </div>

            {
                showSlider && (
                    <SliderCart onClose={() => setShowSlider(false)} />
                )
            }
        </>
    );
}