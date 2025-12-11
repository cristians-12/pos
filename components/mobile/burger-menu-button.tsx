import React from 'react';
import { IoMenu } from 'react-icons/io5';

export default function BurgerMenuButton() {
    return (
        <button className='bg-orange-400 md:hidden fixed bottom-[3%] left-5 rounded-full px-5 py-5'>
            <IoMenu color='white' size={30} />
        </button>
    );
}