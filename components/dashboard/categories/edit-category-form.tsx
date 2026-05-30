"use client"
import InputFormik from "@/components/input-formik";
import { Form, Formik } from "formik";
import { updateCategory } from "@/services/category.service";

interface Props {
    item: { id: number; name: string }
    onSuccess?: () => void
}

export default function EditCategoryForm({ item, onSuccess }: Props) {
    return (
        <Formik
            initialValues={{ name: item.name }}
            onSubmit={async (values) => {
                await updateCategory(item.id, values.name)
                onSuccess?.()
            }}
        >
            {({ values }) => (
                <Form className="flex flex-col gap-4">
                    <div>
                        <label className="text-sm font-medium text-gray-700">Nombre de la categoría</label>
                        <InputFormik
                            name="name"
                            type="text"
                            value={values.name}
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
