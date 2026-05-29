"use client"
import InputFormik from "@/components/input-formik";
import { Field, Form, Formik } from "formik";
import { updateIngredient } from "@/services/ingredient.service";

const UNITS = ['g', 'kg', 'ml', 'l', 'unit'] as const

interface Props {
    item: {
        id: number
        name: string
        quantity: number
        price: number
        unit: string
    }
    onSuccess?: () => void
}

export default function EditIngredientForm({ item, onSuccess }: Props) {
    return (
        <Formik
            initialValues={{
                name: item.name,
                quantity: item.quantity,
                price: item.price,
                unit: item.unit
            }}
            onSubmit={async (values) => {
                await updateIngredient({
                    id: item.id,
                    name: values.name,
                    quantity: values.quantity,
                    price: values.price,
                    unit: values.unit
                })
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
                        Guardar cambios
                    </button>
                </Form>
            )}
        </Formik>
    )
}
