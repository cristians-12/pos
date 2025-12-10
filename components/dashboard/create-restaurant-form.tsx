import React, { useState } from 'react'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'

export default function CreateRestaurantForm({ onSubmit }) {
  const [preview, setPreview] = useState(null)

  return (
    <Formik
      initialValues={{
        name: '',
        description: '',
        address: '',
        image: null
      }}
      validationSchema={Yup.object({
        name: Yup.string().required('Requerido'),
        description: Yup.string().required('Requerido'),
        address: Yup.string().required('Requerido'),
      })}
      onSubmit={async (values, { setSubmitting }) => {
        const formData = new FormData()
        formData.append("name", values.name)
        formData.append("description", values.description)
        formData.append("address", values.address)

        if (values.image) {
          formData.append("image", values.image)
        }

        await onSubmit(formData)
        setSubmitting(false)
      }}
    >
      {({ setFieldValue, isSubmitting }) => (
        <Form>
          <div>
            <label>Nombre</label>
            <Field name="name" />
            <ErrorMessage name="name" component="div" />
          </div>

          <div>
            <label>Descripción</label>
            <Field name="description" />
            <ErrorMessage name="description" component="div" />
          </div>

          <div>
            <label>Dirección</label>
            <Field name="address" />
            <ErrorMessage name="address" component="div" />
          </div>

          <div>
            <label>Imagen</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files[0]
                setFieldValue("image", file)

                if (file) {
                  setPreview(URL.createObjectURL(file))
                }
              }}
            />
          </div>

          {preview && (
            <img 
              src={preview} 
              alt="preview" 
              style={{ width: 120, marginTop: 10 }}
            />
          )}

          <button type="submit" disabled={isSubmitting}>
            Crear Restaurante
          </button>
        </Form>
      )}
    </Formik>
  )
}