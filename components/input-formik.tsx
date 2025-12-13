import { Field } from 'formik';
import React from 'react';

interface Props {
    type: string;
    name: string;
    className?: string;
    value: any;
}

export default function InputFormik({ name, type, className, value }: Props) {
    return (
        <Field
            name={name}
            type={type}
            className={`${className} bg-white w-full p-3 rounded-lg border border-gray-300 mt-1`}
            value={value}
        />
    );
}