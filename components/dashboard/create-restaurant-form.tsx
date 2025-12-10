import React, { useState } from 'react'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import Image from 'next/image'
import { userPlaceholder } from '@/assets/images'

export default function CreateRestaurantForm({ onSubmit }) {
  const [logoPreview, setLogoPreview] = useState(null)
  const [coverPreview, setCoverPreview] = useState(null)

  return (
    <Formik
      initialValues={{
        name: '',
        description: '',
        address: '',
        phone_number: '',
        logo: null,        // Antes era "image"
        cover_image: null  // Nueva
      }}
      validationSchema={Yup.object({
        name: Yup.string().required('Requerido'),
        description: Yup.string().required('Requerido'),
        address: Yup.string().required('Requerido'),
        phone_number: Yup.string()
          .required('El número de teléfono es necesario')
          .min(8, 'Mínimo 8 dígitos')
      })}
      onSubmit={async (values, { setSubmitting }) => {
        const formData = new FormData()
        formData.append("name", values.name)
        formData.append("description", values.description)
        formData.append("address", values.address)
        formData.append("phone_number", values.phone_number)

        if (values.logo) {
          formData.append("logo", values.logo)
        }

        if (values.cover_image) {
          formData.append("cover_image", values.cover_image)
        }

        await onSubmit(formData)
        setSubmitting(false)
      }}
    >
      {({ setFieldValue, isSubmitting }) => (
        <Form className='flex flex-col w-full max-w-2xl mx-auto items-center gap-5'>

          {/* 🖼️ PORTADA / COVER */}
          <div className="w-full relative">
            <label className="font-semibold mb-2 block">Imagen de Portada</label>
            <div className="relative w-full h-48 bg-gray-200 rounded-xl overflow-hidden group">
              <Image
                src={coverPreview || userPlaceholder}
                alt="Portada"
                fill
                className="object-cover"
              />
              
              {/* Overlay para cambiar imagen */}
              <label className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                <span className="text-white font-medium">📷 Cambiar portada</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (file) {
                      setFieldValue("cover_image", file)
                      setCoverPreview(URL.createObjectURL(file))
                    }
                  }}
                />
              </label>
            </div>
            <p className="text-gray-500 text-sm mt-1">Recomendado: 1200 x 400 px</p>
          </div>

          {/* 🔵 LOGO / AVATAR */}
          <div className="relative -mt-16 z-10">
            <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg group">
              <Image
                src={logoPreview || userPlaceholder}
                alt="Logo"
                fill
                className="object-cover"
              />
              
              {/* Overlay para cambiar imagen */}
              <label className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer rounded-full">
                <span className="text-white text-2xl">📷</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (file) {
                      setFieldValue("logo", file)
                      setLogoPreview(URL.createObjectURL(file))
                    }
                  }}
                />
              </label>
            </div>
            <p className="text-gray-500 text-sm mt-2 text-center">Logo</p>
          </div>

          {/* Campos de texto */}
          <div className="w-full">
            <label className="font-semibold">Nombre</label>
            <Field 
              name="name" 
              className="bg-white w-full p-3 rounded-lg border border-gray-300 mt-1" 
              placeholder="Nombre del restaurante"
            />
            <ErrorMessage className='text-red-500 text-sm' name="name" component="div" />
          </div>

          <div className="w-full">
            <label className="font-semibold">Descripción</label>
            <Field
              placeholder="Describe tu restaurante, especialidades, ambiente..."
              name="description"
              as="textarea"
              rows={4}
              className="bg-white w-full p-3 rounded-lg border border-gray-300 mt-1"
            />
            <ErrorMessage className='text-red-500 text-sm' name="description" component="div" />
          </div>

          <div className="w-full">
            <label className="font-semibold">Dirección</label>
            <Field 
              name="address" 
              className="bg-white w-full p-3 rounded-lg border border-gray-300 mt-1"
              placeholder="Calle, número, colonia, ciudad"
            />
            <ErrorMessage className='text-red-500 text-sm' name="address" component="div" />
          </div>

          <div className="w-full">
            <label className="font-semibold">Teléfono</label>
            <Field
              name="phone_number"
              className="bg-white w-full p-3 rounded-lg border border-gray-300 mt-1"
              placeholder="Ej: +52 555 123 4567"
              type="tel"
            />
            <ErrorMessage className='text-red-500 text-sm' name="phone_number" component="div" />
          </div>

          <button 
            className='bg-orange-500 hover:bg-orange-600 text-white py-3 px-6 rounded-lg cursor-pointer mt-5 w-full font-semibold transition-colors disabled:opacity-50' 
            type="submit" 
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Creando...' : 'Crear Restaurante'}
          </button>
        </Form>
      )}
    </Formik>
  )
}