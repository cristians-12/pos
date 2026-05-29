'use client'
import InputFormik from '@/components/input-formik'
import { createMenu, CreateMenuData } from '@/services/menu.service'
import { IIngredient } from '@/types/menu/interface'
import { Field, Form, Formik } from 'formik'
import { useState } from 'react'

interface Props {
    ingredients: IIngredient[]
    onSuccess?: () => void
}

export default function CreateMenuForm({ ingredients, onSuccess }: Props) {
    const [preview, setPreview] = useState<string | null>(null)

    const handleSubmit = async (values: CreateMenuData) => {
        await createMenu(values)
        onSuccess?.()
    }

    return (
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
                <Form className="flex flex-col gap-4">
                    <div>
                        <label className="text-sm font-medium text-gray-700">Nombre del platillo</label>
                        <InputFormik
                            value={values.name}
                            name="name"
                            type="text"
                        />
                    </div>

                    <div>
                        <label className="text-sm font-medium text-gray-700">Precio</label>
                        <InputFormik
                            value={values.price}
                            name="price"
                            type="number"
                        />
                    </div>

                    <div>
                        <label className="text-sm font-medium text-gray-700">Imagen</label>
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
                    </div>

                    {preview && (
                        <img
                            src={preview}
                            alt="Vista previa"
                            className="w-80 h-80 object-cover rounded-lg mx-auto"
                        />
                    )}

                    <div>
                        <label className="text-sm font-medium text-gray-700">Ingredientes</label>
                        <div className="mt-2 space-y-2 max-h-48 overflow-y-auto">
                            {ingredients.map((ingredient) => (
                                <label key={ingredient.id} className="flex items-center gap-2 cursor-pointer">
                                    <Field
                                        type="checkbox"
                                        name="ingredients"
                                        value={ingredient.id.toString()}
                                        className="accent-primary-400"
                                    />
                                    <span className="text-gray-700">{ingredient.name}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <button
                        className="bg-primary-800 text-white py-3 rounded-lg font-bold cursor-pointer hover:bg-primary-500 transition-colors"
                        type="submit"
                    >
                        Guardar platillo
                    </button>
                </Form>
            )}
        </Formik>
    )
}
