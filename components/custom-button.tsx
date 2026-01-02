import React, { ButtonHTMLAttributes } from 'react';
import Loader from './loader';

interface Props {
    className?: string;
    innerText?: string;
    loading?: boolean;
    onClick?: () => void;
    disabled?: boolean;
    type?: "button" | "submit" | "reset";
}

export default function CustomButton({
    className,
    innerText,
    loading,
    onClick,
    disabled,
    type
}: Props) {
    return (
        <button type={type ?? 'button'} className={`${className} flex justify-center`} disabled={disabled} onClick={onClick}>
            {
                loading
                    ? <Loader color='red-500' />
                    : innerText
            }
        </button>
    );
}