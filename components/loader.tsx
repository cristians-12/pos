// src/components/Loader.tsx
import React from 'react';

interface LoaderProps {
    color: string;
    size?: 'sm' | 'md' | 'lg' | 'xl';
}

const colorClasses: { [key: string]: string } = {
    'blue-500': 'border-t-blue-500',
    'red-600': 'border-t-red-600',
    'green-500': 'border-t-green-500',
    'purple-700': 'border-t-purple-700',
    'indigo-400': 'border-t-indigo-400',
};

export default function Loader({ color, size = 'md' }: LoaderProps) {

    const sizeClasses: { [key: string]: string } = {
        sm: 'w-6 h-6 border-2',
        md: 'w-8 h-8 border-4',
        lg: 'w-12 h-12 border-4',
        xl: 'w-16 h-16 border-8',
    };

    const colorClass = colorClasses[color] || 'border-t-current';

    const loaderClasses = `
    animate-spin 
    rounded-full 
    border-solid 
    border-primary-100
    ${colorClass} 
    ${sizeClasses[size]}
  `;

    return (
        <div className={loaderClasses.trim()} role="status">
            <span className="sr-only">Cargando...</span>
        </div>
    );
}