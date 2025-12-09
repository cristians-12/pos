import React from 'react';
import Loader from './loader';

interface Props {
    className?: string;
    innerText?: string;
    loading?: boolean;
    onClick?: () => void;
    disabled?: boolean;
}

export default function CustomButton({
    className,
    innerText,
    loading,
    onClick,
    disabled
}: Props) {
    return (
        <button className={`${className} flex justify-center`} disabled={disabled} onClick={onClick}>
            {
                loading
                    ? <Loader color='red-500' />
                    : innerText
            }
        </button>
    );
}