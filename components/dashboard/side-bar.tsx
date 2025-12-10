import React from 'react';

export default function SideBar() {
    return (
        <aside className="w-64 h-screen bg-white shadow-md p-5 fixed">
            <h2 className="text-xl font-bold mb-6">Dashboard</h2>

            <nav className="flex flex-col gap-3">
                <a href="/dashboard" className="hover:text-blue-600">Inicio</a>
                <a href="/dashboard/orders" className="hover:text-blue-600">Pedidos</a>
                <a href="/dashboard/restaurant" className="hover:text-blue-600">Mi restaurante</a>
                <a href="/dashboard/settings" className="hover:text-blue-600">Ajustes</a>
            </nav>
        </aside>
    );
}