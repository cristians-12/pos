import { getPublicUrl } from '@/services/image.service'
import Image from 'next/image'
import { HiOutlinePhoto } from 'react-icons/hi2'

interface Props {
    item: {
        id: number
        name: string
        price: number
        image_url: string | null
    }
}

export default function MenuProductCard({ item }: Props) {
    return (
        <div className="bg-gray-50 rounded-xl cursor-pointer overflow-hidden hover:shadow-md transition-shadow">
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
    )
}
