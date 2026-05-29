import { createSupabaseServerClient } from '@/utils/supabase/createServerClient'
import { getPublicUrl } from '@/services/image.service'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { HiOutlineMapPin, HiOutlinePhone, HiOutlinePhoto, HiOutlineRectangleGroup } from 'react-icons/hi2'
import { FaWhatsapp } from 'react-icons/fa'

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
                                        <HiOutlineMapPin className="size-4 text-primary-500" />
                                        {restaurant.address}
                                    </span>
                                )}
                                {restaurant.phone_number && (
                                    <span className="flex items-center gap-1">
                                        <HiOutlinePhone className="size-4 text-primary-500" />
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
                                            height={500}
                                            className="w-full md:h-64 object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-44 bg-gray-200 flex items-center justify-center">
                                            <HiOutlinePhoto className="size-10 text-primary-500/50" />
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
                            <HiOutlineRectangleGroup className="size-16 mx-auto mb-3 text-primary-500/50" />
                            <p className="text-lg">Este restaurante aún no tiene productos en su menú</p>
                        </div>
                    )}
                </div>
            </div>
            {restaurant.phone_number && (
                <a
                    href={`https://wa.me/${restaurant.phone_number.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-all hover:scale-110"
                    aria-label="Contactar por WhatsApp"
                >
                    <FaWhatsapp className="size-7" />
                </a>
            )}
        </div>
    )
}
