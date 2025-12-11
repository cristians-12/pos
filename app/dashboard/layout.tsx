import SideBar from '@/components/dashboard/side-bar';
import BurgerMenuButton from '@/components/mobile/burger-menu-button';
import React from 'react';

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen flex bg-gray-100">
            <SideBar />
            <main className="md:w-[80%] w-full">
                {children}
            </main>
            <BurgerMenuButton />
        </div>
    );
}