"use client"

import { supabase } from '@/utils/supabase';
import React, { useState } from 'react';
import { useFormik } from 'formik';
import InputSecure from './input-secure';
import CustomButton from './custom-button';

interface LoginFormValues {
    email: string;
    password: string;
}

const LoginForm = () => {
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const formik = useFormik<LoginFormValues>({
        initialValues: {
            email: '',
            password: '',
        },

        validate: values => {
            const errors: Partial<LoginFormValues> = {};
            if (!values.email) {
                errors.email = 'El email es obligatorio';
            } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(values.email)) {
                errors.email = 'Formato de email inválido';
            }
            if (!values.password) {
                errors.password = 'La contraseña es obligatoria';
            }
            return errors;
        },

        onSubmit: async (values, { setSubmitting }) => {
            setSubmitting(true);
            setErrorMessage(null);

            const { data, error } = await supabase.auth.signInWithPassword({
                email: values.email,
                password: values.password,
            });

            if (error) {
                setErrorMessage(error.message);
                console.error('Error de autenticación:', error.message);
            } else {
                alert('¡Inicio de sesión exitoso!');
                console.log('Usuario autenticado:', data.user);
            }

            setSubmitting(false);
        },
    });

    return (
        <form onSubmit={formik.handleSubmit} className={'m-auto flex flex-col gap-5'}>
            <h2 className='font-bold text-2xl'>Bienvenido de vuelta</h2>

            {errorMessage && (
                <div style={{ color: 'white', backgroundColor: 'red', padding: '10px', marginBottom: '15px' }}>
                    {errorMessage}
                </div>
            )}

            <div className='flex flex-col p-3'>
                <label htmlFor="email">Email</label>
                <InputSecure
                    id="email"
                    name="email"
                    type="email"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.email}
                    className={'bg-[#E5E5E5] p-2 rounded-md w-full'}
                />
                {formik.touched.email && formik.errors.email ? (
                    <div style={{ color: 'orange' }}>{formik.errors.email}</div>
                ) : null}

                <label htmlFor="password">Contraseña</label>
                <InputSecure
                    id="password"
                    name="password"
                    type="password"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.password}
                    className={'bg-[#E5E5E5] p-2 rounded-md w-full'}
                />
                {formik.touched.password && formik.errors.password ? (
                    <div style={{ color: 'orange' }}>{formik.errors.password}</div>
                ) : null}
            </div>

            <CustomButton
                className='bg-orange-300 rounded-2xl font-bold py-3 mx-3'
                innerText='Iniciar Sesión'
                loading={formik.isSubmitting}
                disabled={formik.isSubmitting}

            />
        </form>
    );
};

export default LoginForm;