"use client"

import { supabase } from '@/utils/supabase';
import React, { useState } from 'react';
import { useFormik } from 'formik';

// 🚨 Define la estructura del formulario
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

            // Usar signInWithPassword para login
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
        <form onSubmit={formik.handleSubmit} style={{ maxWidth: '400px', margin: 'auto' }}>
            <h2>Inicio de Sesión POS</h2>

            {/* Muestra errores de Supabase */}
            {errorMessage && (
                <div style={{ color: 'white', backgroundColor: 'red', padding: '10px', marginBottom: '15px' }}>
                    {errorMessage}
                </div>
            )}

            <div>
                <label htmlFor="email">Email</label>
                <input
                    id="email"
                    name="email"
                    type="email"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.email}
                />
                {formik.touched.email && formik.errors.email ? (
                    <div style={{ color: 'orange' }}>{formik.errors.email}</div>
                ) : null}
            </div>


            <div>
                <label htmlFor="password">Contraseña</label>
                <input
                    id="password"
                    name="password"
                    type="password"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.password}
                />
                {formik.touched.password && formik.errors.password ? (
                    <div style={{ color: 'orange' }}>{formik.errors.password}</div>
                ) : null}
            </div>

            <button type="submit" disabled={formik.isSubmitting}>
                {formik.isSubmitting ? 'Iniciando sesión...' : 'Iniciar Sesión'}
            </button>
        </form>
    );
};

export default LoginForm;