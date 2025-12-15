import CreateMenuForm from '@/components/dashboard/menu/create-menu-item-form';
import React from 'react';



export default function page() {
    return (
        <section className='min-h-[90dvh] flex flex-col justify-center items-center'>
            <CreateMenuForm
                ingredients={[]}
            />
        </section>
    );
}