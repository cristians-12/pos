import React from 'react';
import MeatballLoader from './loader';

export default function FullScreenLoader({ height }: { height: string }) {
    return (
        <div style={{ height: height }} className='flex items-center justify-center'>
            <MeatballLoader />
        </div >
    );
}