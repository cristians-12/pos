'use client'
import InputFormik from '@/components/input-formik'
import { createMenu, CreateMenuData } from '@/services/menu.service'
import { IIngredient } from '@/types/menu/interface'
import { Field, Form, Formik } from 'formik'
import { useState } from 'react'

interface Props {
    ingredients: IIngredient[]
}

export default function CreateMenuForm({ ingredients }: Props) {
    const [preview, setPreview] = useState<string | null>(null)

    const handleSubmit = async (values: CreateMenuData) => {
        await createMenu(values)
    }

    return (
        <>
            <h2 className='font-bold my-5'>Agrega un platillo a tu menu</h2>
            <Formik<CreateMenuData>
                initialValues={{
                    name: '',
                    price: 0,
                    ingredients: [],
                    image: null,
                }}
                onSubmit={handleSubmit}
            >
                {({ values, setFieldValue }) => (
                    <Form className="flex flex-col gap-2">

                        <label>Nombre del platillo</label>
                        <InputFormik
                            value={values.name}
                            name="name"
                            type="text"
                        />

                        <label>Precio</label>
                        <InputFormik
                            value={values.price}
                            name="price"
                            type="number"
                        />

                        <input
                            type="file"
                            accept="image/*"
                            className="bg-white w-full p-3 rounded-lg border border-gray-300 mt-1"
                            onChange={(e) => {
                                const file = e.currentTarget.files?.[0] || null
                                setFieldValue('image', file)
                                if (file) {
                                    const objectUrl = URL.createObjectURL(file)
                                    setPreview(objectUrl)
                                } else {
                                    setPreview(null)
                                }
                            }}
                        />

                        {preview && (
                            <img
                                src={preview}
                                alt="Vista previa"
                                className="mt-3 w-80 h-80 object-cover rounded-lg mx-auto cursor-pointer"
                            />
                        )}

                        <div>
                            <label>Tus ingredientes</label>
                            {ingredients.map((ingredient) => (
                                <label key={ingredient.id} className="block">
                                    <Field
                                        type="checkbox"
                                        name="ingredients"
                                        value={ingredient.id.toString()}
                                    />
                                    {ingredient.name}
                                </label>
                            ))}
                        </div>

                        <button className='bg-orange-400 py-5 rounded-[7px] cursor-pointer font-bold' type="submit">Enviar</button>
                    </Form>
                )}
            </Formik>
        </>
    )
}