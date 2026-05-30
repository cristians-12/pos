import useLocalStorage from '@/hooks/useLocalStorage';
import React, { useMemo } from 'react';

interface Props {
    onClose: () => void
}

export default function SliderCart({ onClose }: Props) {
    const { getFromStorage } = useLocalStorage();

    console.log(JSON.parse(getFromStorage('cart') || '[]'));

    const itemsFromCart = useMemo(() => {
        return JSON.parse(getFromStorage('cart') || '[]');
    }, [getFromStorage]);

    return (
        <div className='bg-primary-500 fixed right-0 top-0 w-[30%] h-full z-30'>
            {
                itemsFromCart.map((item: any) => (
                    <div key={item.id}>
                        <p>{item.name}</p>
                        <p>${item.price}</p>
                    </div>
                ))
            }
        </div>
    );
}