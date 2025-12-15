import InputFormik from "@/components/input-formik";
import { Form, Formik } from "formik";

interface Props{
    onSubmit: (values: any) => void;

}

export default function CreateIngredientForm({onSubmit}:Props) {
    return (
        <Formik
            initialValues={{
                name: '',
                price: 0
            }}
            onSubmit={onSubmit}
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