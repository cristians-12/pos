import MenuProductCard from '@/components/public/menu-product-card'
import { createSupabaseServerClient } from '@/utils/supabase/createServerClient'
import { getPublicUrl } from '@/services/image.service'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { HiOutlineMapPin, HiOutlinePhone, HiOutlineRectangleGroup, HiShoppingCart } from 'react-icons/hi2'
import { FaWhatsapp } from 'react-icons/fa'
import CartContainer from '@/components/client/cart-container-fragment'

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

    const [{ data: menuItems, error: menuError }, { data: categories }] = await Promise.all([
        supabase
            .from('menu_item')
            .select('*, categories(id, name)')
            .eq('restaurant_id', restaurant.id)
            .order('id', { ascending: false }),
        supabase
            .from('categories')
            .select('id, name')
            .eq('restaurant_id', restaurant.id)
            .order('name', { ascending: true }),
    ])

    if (menuError) {
        console.error('Error fetching menu items:', menuError)
    }

    const grouped = (() => {
        type Group = { id: number | null; name: string; items: NonNullable<typeof menuItems> }
        const map = new Map<string, Group>()
        categories?.forEach((c) => map.set(String(c.id), { id: c.id, name: c.name, items: [] }))
        const UNCATEGORIZED = 'uncategorized'
        menuItems?.forEach((item: any) => {
            const catId = item.category_id != null ? String(item.category_id) : null
            const catRel = item.categories as { id: number; name: string } | null
            const key = catId ?? (catRel?.id ? String(catRel.id) : null)
            const name = catRel?.name ?? categories?.find((c) => String(c.id) === key)?.name ?? null
            if (key && map.has(key)) {
                map.get(key)!.items.push(item)
            } else if (key && name) {
                if (!map.has(key)) map.set(key, { id: Number(key), name, items: [] })
                map.get(key)!.items.push(item)
            } else {
                if (!map.has(UNCATEGORIZED)) map.set(UNCATEGORIZED, { id: null, name: 'Otros / Sin categoría', items: [] })
                map.get(UNCATEGORIZED)!.items.push(item)
            }
        })
        const groups = Array.from(map.values()).filter((g) => g.items.length > 0)
        if (groups.length === 0 && menuItems?.length) return [{ id: null, name: 'Todos', items: menuItems as any }]
        const withCat = groups.filter((g) => g.id !== null)
        const withoutCat = groups.filter((g) => g.id === null)
        return [...withCat, ...withoutCat]
    })()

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
                            quality={70}
                            className="object-cover"
                        />

                        {/* Overlay oscuro difuminado */}
                        <div className="absolute inset-0 bg-black/40 backdrop-blur-[10px]" />
                    </>
                ) : (
                    <div className="w-full h-full bg-gradient-to-r from-primary-400 to-primary-600" />
                )}
            </div>

            <div className="w-full px-6 md:px-20 -mt-16 relative z-10">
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
                    <h2 className="text-xl font-bold text-gray-800 mb-2">Nuestro menú</h2>

                    {grouped.length > 0 && menuItems && menuItems.length > 0 ? (
                        <>
                            {grouped.length > 1 && (
                                <div className="sticky top-0 z-20 bg-white/95 backdrop-blur -mx-6 px-6 py-3 mb-6 border-b flex gap-2 overflow-x-auto scrollbar-none">
                                    {grouped.map((g) => (
                                        <a
                                            key={g.id ?? 'uncategorized'}
                                            href={`#cat-${g.id ?? 'uncategorized'}`}
                                            className="shrink-0 px-4 py-1.5 rounded-full text-sm font-semibold bg-gray-100 hover:bg-primary-800 hover:text-white transition-colors"
                                        >
                                            {g.name} <span className="opacity-60">({g.items.length})</span>
                                        </a>
                                    ))}
                                </div>
                            )}

                            <div className="space-y-10">
                                {grouped.map((group) => (
                                    <section key={group.id ?? 'uncategorized'} id={`cat-${group.id ?? 'uncategorized'}`} className="scroll-mt-20">
                                        <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-4">
                                            <span className="w-1 h-6 bg-primary-800 rounded-full" />
                                            {group.name}
                                            <span className="text-sm font-normal text-gray-400">— {group.items.length} producto{group.items.length !== 1 ? 's' : ''}</span>
                                        </h3>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                            {group.items.map((item) => (
                                                <MenuProductCard key={item.id} item={item} />
                                            ))}
                                        </div>
                                    </section>
                                ))}
                            </div>
                        </>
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
            <CartContainer />
        </div>
    )
}
