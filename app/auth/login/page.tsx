import { imageBusiness } from '@/assets/images';
import LoginForm from '@/components/login-form';
import Image from 'next/image';
import React from 'react';

export default function page() {
    return (
        <main>
            <section className='md:flex'>
                <div className='md:w-[60%]'>
                    <Image className='w-full md:h-screen object-cover' width={500} height={500} src={imageBusiness} alt='image' />
                </div>
                <LoginForm />
            </section>
        </main>
    );
}