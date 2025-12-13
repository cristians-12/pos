'use client'
import { IIngredient } from '@/types/menu/interface';
import { Field, Form, Formik } from 'formik';
import React from 'react';

interface Props {
    ingredients: IIngredient[];
}

export default function CreateMenuForm({ ingredients }: Props) {
    return (
        <Formik
            initialValues={
                {
                    name: '',
                    price: 0,
                    ingredients: []
                }
            }
            onSubmit={(values) => {
                console.log(values);
            }}
        >
            {
                ({ values }) =>
                (<Form className='flex flex-col '>
                    <label>Nombre del platillo</label>
                    <Field name="name" type="text" />
                    <label>Precio</label>
                    <Field name="price" type="number" />
                    <div>
                        <label>Ingredientes</label> <br />
                        {ingredients.map((ingredient) => (
                            <label key={ingredient.id}>
                                <Field
                                    type="checkbox"
                                    name="ingredients"
                                    value={ingredient.id.toString()}
                                />
                                {ingredient.name}
                            </label>
                        ))}
                    </div>
                </Form>
                )
            }
        </Formik >
    );
}