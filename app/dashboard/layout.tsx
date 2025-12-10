import SideBar from '@/components/dashboard/side-bar';
import React from 'react';

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen flex bg-gray-100">
            <SideBar />
            <main className="w-[80%]">
                {children}
            </main>

        </div>
    );
}