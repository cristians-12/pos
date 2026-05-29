"use client"

import { userPlaceholder } from '@/assets/images'
import { RestaurantType } from '@/types/restaurant'
import { getPublicUrl } from '@/services/image.service'
import Image from 'next/image'
import { useState } from 'react'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import { useQueryClient } from '@tanstack/react-query'

export default function RestaurantInfo({ restaurant: initial }: { restaurant: RestaurantType }) {
  const [editing, setEditing] = useState(false)
  const [restaurant, setRestaurant] = useState(initial)
  const [logoPreview, setLogoPreview] = useState<string | null>(null)
  const [coverPreview, setCoverPreview] = useState<string | null>(null)
  const queryClient = useQueryClient()

  async function handleUpdate(values: any) {
    const formData = new FormData()
    formData.append('name', values.name)
    formData.append('description', values.description)
    formData.append('address', values.address)
    formData.append('phone_number', values.phone_number)

    if (values.logo) formData.append('logo', values.logo)
    if (values.cover_image) formData.append('cover_image', values.cover_image)

    const res = await fetch('/api/restaurant', { method: 'PUT', body: formData })
    if (!res.ok) throw new Error('Error al actualizar')

    const updated = await res.json()
    setRestaurant(updated)
    queryClient.invalidateQueries({ queryKey: ['restaurant'] })
    setEditing(false)
    setLogoPreview(null)
    setCoverPreview(null)
  }

  if (editing) {
    return (
      <Formik
        initialValues={{
          name: restaurant.name || '',
          description: restaurant.description || '',
          address: restaurant.address || '',
          phone_number: restaurant.phone_number || '',
          logo: null,
          cover_image: null,
        }}
        validationSchema={Yup.object({
          name: Yup.string().required('Requerido'),
          description: Yup.string().required('Requerido'),
          address: Yup.string().required('Requerido'),
          phone_number: Yup.string()
            .required('El número de teléfono es necesario')
            .min(8, 'Mínimo 8 dígitos'),
        })}
        onSubmit={async (values, { setSubmitting }) => {
          await handleUpdate(values)
          setSubmitting(false)
        }}
      >
        {({ setFieldValue, isSubmitting }) => (
          <Form className="flex flex-col w-full max-w-2xl mx-auto items-center gap-5 mt-4 bg-white p-6 rounded-xl shadow">
            <div className="w-full relative">
              <div className="relative w-full h-48 bg-gray-200 rounded-xl overflow-hidden group">
                <Image
                  src={coverPreview || getPublicUrl(restaurant.cover_image_url, 'avatars') || userPlaceholder}
                  alt="Portada"
                  fill
                  className="object-cover"
                />
                <label className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                  <span className="text-white font-medium">Cambiar portada</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0]
                      if (file) {
                        setFieldValue('cover_image', file)
                        setCoverPreview(URL.createObjectURL(file))
                      }
                    }}
                  />
                </label>
              </div>
            </div>

            <div className="relative -mt-16 z-10">
              <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg group">
                <Image
                  src={logoPreview || getPublicUrl(restaurant.image_url, 'avatars') || userPlaceholder}
                  alt="Logo"
                  fill
                  className="object-cover"
                />
                <label className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer rounded-full">
                  <span className="text-white text-2xl">+</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0]
                      if (file) {
                        setFieldValue('logo', file)
                        setLogoPreview(URL.createObjectURL(file))
                      }
                    }}
                  />
                </label>
              </div>
            </div>

            <div className="w-full">
              <label className="font-semibold">Nombre</label>
              <Field name="name" className="bg-white w-full p-3 rounded-lg border border-gray-300 mt-1" placeholder="Nombre del restaurante" />
              <ErrorMessage className="text-red-500 text-sm" name="name" component="div" />
            </div>

            <div className="w-full">
              <label className="font-semibold">Descripción</label>
              <Field name="description" as="textarea" rows={4} className="bg-white w-full p-3 rounded-lg border border-gray-300 mt-1" placeholder="Describe tu restaurante" />
              <ErrorMessage className="text-red-500 text-sm" name="description" component="div" />
            </div>

            <div className="w-full">
              <label className="font-semibold">Dirección</label>
              <Field name="address" className="bg-white w-full p-3 rounded-lg border border-gray-300 mt-1" placeholder="Dirección" />
              <ErrorMessage className="text-red-500 text-sm" name="address" component="div" />
            </div>

            <div className="w-full">
              <label className="font-semibold">Teléfono</label>
              <Field name="phone_number" className="bg-white w-full p-3 rounded-lg border border-gray-300 mt-1" placeholder="Teléfono" type="tel" />
              <ErrorMessage className="text-red-500 text-sm" name="phone_number" component="div" />
            </div>

            <div className="flex gap-3 w-full">
              <button type="submit" disabled={isSubmitting} className="flex-1 bg-primary-500 hover:bg-primary-600 text-white py-3 px-6 rounded-lg font-semibold transition-colors disabled:opacity-50 cursor-pointer">
                {isSubmitting ? 'Guardando...' : 'Guardar cambios'}
              </button>
              <button type="button" onClick={() => { setEditing(false); setLogoPreview(null); setCoverPreview(null) }} className="px-6 py-3 rounded-lg border border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition-colors cursor-pointer">
                Cancelar
              </button>
            </div>
          </Form>
        )}
      </Formik>
    )
  }

  return (
    <section className="relative">
      <div className="mt-4 bg-white p-4 rounded shadow flex flex-col items-center">
        <div className="relative w-full h-48 bg-gray-200 rounded-xl overflow-hidden group">
          <Image src={getPublicUrl(restaurant.cover_image_url, 'avatars') || userPlaceholder} alt="Portada" fill className="object-cover" />
        </div>
        <Image
          className="rounded-full md:w-[20%] md:h-[20%] w-[50%] h-[50%] object-cover md:mt-[-10%] mt-[-30%] z-30 border-[6px] border-gray-200"
          width={500}
          height={500}
          src={getPublicUrl(restaurant.image_url, 'avatars') || userPlaceholder}
          alt="restaurant logo"
        />
        <p className="font-bold text-2xl">{restaurant?.name}</p>
        <p>{restaurant?.address}</p>
        <p>{restaurant?.phone_number}</p>

        <button
          onClick={() => setEditing(true)}
          className="mt-4 flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
          </svg>
          Editar información
        </button>
      </div>
    </section>
  )
}
