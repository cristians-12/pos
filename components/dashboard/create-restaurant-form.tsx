import React, { useState } from 'react'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import Image from 'next/image'
import { userPlaceholder } from '@/assets/images'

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
        <Form className='flex flex-col w-[4 className="w-full"0%] mx-auto items-center gap-5'>

          <Image
            src={preview ? preview : userPlaceholder}
            alt="preview"
            width={300}
            height={300}
            className='w-[200px] rounded-full'
          />


          <div className="w-full">
            <label>Nombre</label> <br />
            <Field name="name" className="bg-white w-full p-2 rounded-[7px]" />
            <ErrorMessage className='text-red-500' name="name" component="div" />
          </div>

          <div className="w-full">
            <Field
              placeholder="Describe tu restaurante, especialidades, ambiente..."
              name="description"
              as="textarea"
              rows={6}
              className="bg-white w-full p-2 rounded-[7px] mt-5"
            />
            <ErrorMessage className='text-red-500' name="description" component="div" />
          </div>

          <div className="w-full">
            <label>Dirección</label>
            <Field name="address" className="bg-white w-full p-2 rounded-[7px]" />
            <ErrorMessage className='text-red-500' name="address" component="div" />
          </div>

          <div className="w-full">
            <label>Imagen</label> <br />
            <input
              type="file"
              accept="image/*"
              className='bg-orange-300 p-2 rounded-[7px]'
              onChange={(e) => {
                const file = e.target.files[0]
                setFieldValue("image", file)

                if (file) {
                  setPreview(URL.createObjectURL(file))
                }
              }}
            />
          </div>

          <button className='bg-orange-300 py-3 rounded-[7px] cursor-pointer mt-5' type="submit" disabled={isSubmitting}>
            Crear Restaurante
          </button>
        </Form>
      )}
    </Formik>
  )
}