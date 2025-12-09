"use client"
import React, { useState } from 'react';
import { FaRegEye, FaRegEyeSlash } from 'react-icons/fa';

interface InputSecureProps {
    id: string;
    name: string;
    type: string;
    value: string | number | readonly string[] | undefined;
    className?: string;
    onChange: React.ChangeEventHandler<HTMLInputElement>;
    onBlur: React.FocusEventHandler<HTMLInputElement>;
}


export default function InputSecure({
    id,
    name,
    type,
    onChange,
    onBlur,
    value,
    className
}: InputSecureProps) {

    const [open, setOpen] = useState<boolean>(false);

    const inputType = (type === 'password' && open) ? 'text' : type;

    const toggleVisibility = () => {
        setOpen(prevOpen => !prevOpen);
    }

    return (
        <div style={{ display: 'flex', alignItems: 'center', position: 'relative' }}>
            <input
                id={id}
                name={name}
                type={inputType}
                onChange={onChange}
                onBlur={onBlur}
                value={value}
                className={`${className} pr-10`}
            />

            {type === 'password' && (
                <button
                    type="button"
                    onClick={toggleVisibility}
                    style={{ position: 'absolute', right: '10%', cursor: 'pointer', background: 'none', border: 'none' }}
                >
                    {open
                        ? <FaRegEyeSlash style={{ color: '#888' }} />
                        : <FaRegEye style={{ color: '#888' }} />
                    }
                </button>
            )}
        </div>
    );
}