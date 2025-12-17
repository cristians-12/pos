"use client"
import InputFormik from "@/components/input-formik";
import { Form, Formik } from "formik";

interface Props{
    onSubmitForm: (values: any) => void;

}

export default function CreateIngredientForm({onSubmitForm}:Props) {
    return (
        <Formik
            initialValues={{
                name: '',
                price: 0
            }}
            onSubmit={onSubmitForm}
        >
            {
                ({ values }) => (
                    <Form>
                        <InputFormik
                            name="name"
                            type="text"
                            value={values.name}
                        />
                        <InputFormik
                            name="price"
                            type="text"
                            value={values.price}
                        />
                    </Form>

                )
            }
        </Formik>
    )
}