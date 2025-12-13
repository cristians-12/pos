import CreateMenuForm from '@/components/dashboard/menu/create-menu-item-form';
import React from 'react';

export default function page() {
    return (
        <section className='min-h-[90dvh] flex flex-col justify-center items-center'>
            <CreateMenuForm
                ingredients={[{ id: 1, menu_item_id: 2, name: 'Yupi' }]}
            />
        </section>
    );
}