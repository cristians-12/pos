// app/auth/login/page.tsx
import { Suspense } from 'react'
import { imageBusiness } from '@/assets/images'
import LoginForm from '@/components/login-form'
import Image from 'next/image'

export default function Page() {
    return (
        <main>
            <section className='md:flex'>
                <div className='md:w-[60%]'>
                    <Image 
                        className='w-full md:h-screen object-cover' 
                        width={2000} 
                        height={2000} 
                        src={imageBusiness} 
                        alt='image' 
                    />
                </div>
                <Suspense fallback={<LoginFormSkeleton />}>
                    <LoginForm />
                </Suspense>
            </section>
        </main>
    )
}

// Componente de loading mientras carga
function LoginFormSkeleton() {
    return (
        <div className="m-auto flex flex-col gap-5 animate-pulse">
            <div className="h-8 w-48 bg-gray-200 rounded" />
            <div className="flex flex-col p-3 gap-4">
                <div className="h-4 w-16 bg-gray-200 rounded" />
                <div className="h-10 bg-gray-200 rounded-md" />
                <div className="h-4 w-24 bg-gray-200 rounded" />
                <div className="h-10 bg-gray-200 rounded-md" />
            </div>
            <div className="h-12 bg-gray-200 rounded-2xl mx-3" />
        </div>
    )
}