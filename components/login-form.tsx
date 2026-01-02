"use client"

import React, { useState } from 'react';
import { useFormik } from 'formik';
import InputSecure from './input-secure';
import CustomButton from './custom-button';
import { useRouter, useSearchParams } from 'next/navigation';

const LoginForm = () => {
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const router = useRouter();
    const searchParams = useSearchParams();

    const formik = useFormik({
        initialValues: {
            email: '',
            password: '',
        },

        validate: values => {
            const errors: any = {};
            if (!values.email) {
                errors.email = 'El email es obligatorio';
            }
            if (!values.password) {
                errors.password = 'La contraseña es obligatoria';
            }
            return errors;
        },

        onSubmit: async (values, { setSubmitting }) => {
            setSubmitting(true);
            setErrorMessage(null);

            try {
                const response = await fetch('/api/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(values)
                });

                const result = await response.json();

                if (!response.ok) {
                    setErrorMessage(result.error || 'Error al iniciar sesión');
                    setSubmitting(false);
                    return;
                }

                // REDIRECCIÓN AQUÍ
                const redirect = searchParams.get("redirect") || "/dashboard";
                router.push(redirect);

            } catch (err) {
                setErrorMessage('Error inesperado. Intenta de nuevo.');
            }

            setSubmitting(false);
        },
    });

    return (
        <form onSubmit={formik.handleSubmit} className="m-auto flex flex-col gap-5">
            <h2 className="font-bold text-2xl">Bienvenido de vuelta</h2>

            {errorMessage && (
                <div style={{ color: 'white', backgroundColor: 'red', padding: '10px', marginBottom: '15px' }}>
                    {errorMessage}
                </div>
            )}

            <div className="flex flex-col p-3">
                <label htmlFor="email">Email</label>
                <InputSecure
                    id="email"
                    name="email"
                    type="email"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.email}
                    className="bg-[#E5E5E5] p-2 rounded-md w-full"
                />

                <label htmlFor="password">Contraseña</label>
                <InputSecure
                    id="password"
                    name="password"
                    type="password"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.password}
                    className="bg-[#E5E5E5] p-2 rounded-md w-full"
                />
            </div>

            <CustomButton
                className="bg-orange-300 rounded-2xl font-bold py-3 mx-3"
                innerText="Iniciar Sesión"
                loading={formik.isSubmitting}
                disabled={formik.isSubmitting}
                type='submit'
            />
        </form>
    );
};

export default LoginForm;