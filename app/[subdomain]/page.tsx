import { createSupabaseServerClient } from '@/utils/supabase/createServerClient'
import { getPublicUrl } from '@/services/image.service'
import Image from 'next/image'
import { notFound } from 'next/navigation'

export default async function RestaurantPublicPage({
    params,
}: {
    params: Promise<{ subdomain: string }>
}) {
    const { subdomain: rawSubdomain } = await params
    const subdomain = decodeURIComponent(rawSubdomain)
    const supabase = await createSupabaseServerClient()

    const { data: restaurant, error: restaurantError } = await supabase
        .from('restaurant')
        .select('*')
        .ilike('name', subdomain)
        .maybeSingle();

    if (restaurantError) {
        console.error('Error fetching restaurant:', restaurantError)
    }

    if (!restaurant) {
        console.error('Restaurant not found for subdomain:', subdomain)
        notFound()
    }

    const { data: menuItems, error: menuError } = await supabase
        .from('menu_item')
        .select('*')
        .eq('restaurant_id', restaurant.id)
        .order('id', { ascending: false })

    if (menuError) {
        console.error('Error fetching menu items:', menuError)
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="relative h-64 md:h-60 bg-gray-200 overflow-hidden">
                {getPublicUrl(restaurant.cover_image_url, 'avatars') ? (
                    <>
                        <Image
                            src={getPublicUrl(restaurant.cover_image_url, 'avatars')!}
                            alt="Portada"
                            fill
                            sizes="100vw"
                            quality={100}
                            className="object-cover"
                        />

                        {/* Overlay oscuro difuminado */}
                        <div className="absolute inset-0 bg-black/40 backdrop-blur-[10px]" />
                    </>
                ) : (
                    <div className="w-full h-full bg-gradient-to-r from-primary-400 to-primary-600" />
                )}
            </div>

            <div className="w-full px-20 -mt-16 relative z-10">
                <div className="flex flex-col items-center md:flex-row md:items-end gap-4 mb-8">
                    <div className="size-32 rounded-full w-56 h-56 border-4 border-white shadow-lg overflow-hidden bg-white shrink-0">
                        {getPublicUrl(restaurant.image_url, 'avatars') ? (
                            <Image
                                src={getPublicUrl(restaurant.image_url, 'avatars')!}
                                alt={restaurant.name}
                                width={508}
                                height={508}
                                className="size-full object-cover"
                            />
                        ) : (
                            <div className="size-full bg-primary-200 flex items-center justify-center text-primary-500 text-4xl font-bold">
                                {restaurant.name.charAt(0)}
                            </div>
                        )}
                    </div>
                    <div className="text-center md:text-left">

                        <div className="flex flex-wrap gap-4 mt-2 justify-center md:justify-start text-sm text-gray-500">
                            <div>
                                <h1 className="text-3xl font-bold text-black">{restaurant.name}</h1>
                                {restaurant.description && (
                                    <p className="text-gray-600 mt-1">{restaurant.description}</p>
                                )}
                                {restaurant.address && (
                                    <span className="flex items-center gap-1">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                                        </svg>
                                        {restaurant.address}
                                    </span>
                                )}
                                {restaurant.phone_number && (
                                    <span className="flex items-center gap-1">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                                        </svg>
                                        {restaurant.phone_number}
                                    </span>
                                )}
                            </div>


                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm p-6 mb-8 w-full">
                    <h2 className="text-xl font-bold text-gray-800 mb-6">Nuestro menú</h2>
                    {menuItems && menuItems.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {menuItems.map((item) => (
                                <div key={item.id} className="bg-gray-50 rounded-xl cursor-pointer overflow-hidden hover:shadow-md transition-shadow">
                                    {getPublicUrl(item.image_url, 'menu') ? (
                                        <Image
                                            src={getPublicUrl(item.image_url, 'menu')!}
                                            alt={item.name}
                                            width={400}
                                            height={300}
                                            className="w-full h-44 object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-44 bg-gray-200 flex items-center justify-center text-gray-400">
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-10">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8.25v-1.5m0 1.5c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.871c1.355 0 2.697.056 4.024.166C17.155 8.51 18 9.473 18 10.608v2.513M15 8.25v-1.5m-6 1.5v-1.5m12 9.75-4.5-6.75h-9L3 18.75m18 0v.75a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 19.5v-.75m18 0h-18" />
                                            </svg>
                                        </div>
                                    )}
                                    <div className="p-4">
                                        <h3 className="font-semibold text-gray-800">{item.name}</h3>
                                        <p className="text-primary-500 font-bold text-lg mt-1">
                                            ${item.price?.toLocaleString('es-CO')}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12 text-gray-400">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-16 mx-auto mb-3">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8.25v-1.5m0 1.5c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.871c1.355 0 2.697.056 4.024.166C17.155 8.51 18 9.473 18 10.608v2.513M15 8.25v-1.5m-6 1.5v-1.5m12 9.75-4.5-6.75h-9L3 18.75m18 0v.75a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 19.5v-.75m18 0h-18" />
                            </svg>
                            <p className="text-lg">Este restaurante aún no tiene productos en su menú</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
