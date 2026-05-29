"use client"
import { logOut } from '@/services/auth.service';
import React from 'react';

export default function SideBar() {
    return (
        <aside className="w-[20%] h-screen bg-primary-500 shadow-md p-5 sticky top-0 hidden md:block text-white z-20">
            <h2 className="text-xl font-bold mb-6">Dashboard</h2>

            <nav className="flex flex-col gap-3">
                <a href="/dashboard" className="hover:text-primary-100">Inicio</a>
                <a href="/dashboard/menu" className="hover:text-primary-100">Mi Menu</a>
                <a href="/dashboard/restaurant" className="hover:text-primary-100">Mi restaurante</a>
                <a href="/dashboard/ingredients" className="hover:text-primary-100">Mis ingredientes</a>
                <a href="/dashboard/settings" className="hover:text-primary-100">Ajustes</a>
                <a href="/dashboard/categories" className="hover:text-primary-100">Mis categorias</a>
                <button onClick={logOut} className='justify-self-center'>Cerrar sesion</button>
            </nav>
        </aside>
    );
}