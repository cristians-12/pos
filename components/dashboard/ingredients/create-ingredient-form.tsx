"use client"
import InputFormik from "@/components/input-formik";
import { Field, Form, Formik } from "formik";
import { createIngredient } from "@/services/ingredient.service";

const UNITS = ['g', 'kg', 'ml', 'l', 'unit'] as const

interface Props {
    onSuccess?: () => void;
}

export default function CreateIngredientForm({ onSuccess }: Props) {
    return (
        <Formik
            initialValues={{
                name: '',
                quantity: 0,
                price: 0,
                unit: 'unit'
            }}
            onSubmit={async (values, { resetForm }) => {
                await createIngredient({
                    name: values.name,
                    quantity: values.quantity,
                    price: values.price,
                    unit: values.unit
                })
                resetForm()
                onSuccess?.()
            }}
        >
            {({ values }) => (
                <Form className="flex flex-col gap-4">
                    <div>
                        <label className="text-sm font-medium text-gray-700">Nombre</label>
                        <InputFormik
                            name="name"
                            type="text"
                            value={values.name}
                        />
                    </div>
                    <div>
                        <label className="text-sm font-medium text-gray-700">Cantidad</label>
                        <InputFormik
                            name="quantity"
                            type="number"
                            value={values.quantity}
                        />
                    </div>
                    <div>
                        <label className="text-sm font-medium text-gray-700">Unidad</label>
                        <Field
                            as="select"
                            name="unit"
                            className="bg-white w-full p-3 rounded-lg border border-gray-300 mt-1"
                        >
                            {UNITS.map((u) => (
                                <option key={u} value={u}>{u}</option>
                            ))}
                        </Field>
                    </div>
                    <div>
                        <label className="text-sm font-medium text-gray-700">Precio unitario</label>
                        <InputFormik
                            name="price"
                            type="number"
                            value={values.price}
                        />
                    </div>
                    <button
                        type="submit"
                        className="bg-primary-800 text-white py-3 rounded-lg font-bold cursor-pointer hover:bg-primary-500 transition-colors"
                    >
                        Guardar ingrediente
                    </button>
                </Form>
            )}
        </Formik>
    )
}
