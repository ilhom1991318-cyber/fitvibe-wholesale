"use client"
import HeaderSearch from '@/components/header/header-search'
import { useRouter } from '@/i18n/navigation'
import { ArrowLeft } from 'lucide-react'
import { useTranslations } from 'next-intl'
import React, { useState } from 'react'
import CategoryFilter from '../../categories';
import { useSystem } from '@/context/system-context'
import FooterMobile from '@/components/footer/footer-mobile'

const ProductsMobile = () => {
    const router = useRouter();
    const t = useTranslations()
    const { system } = useSystem();
    const parent_categories = system.parent_categories;
    const [activeCategory, setActiveCategory] = useState<number | null>(null);


    return (
        <div className='min-[1100px]:hidden'>
            <div className='sticky top-0 w-full z-10 p-[13px_16px] flex items-center gap-[15px] bg-primary'>
                <ArrowLeft size={24} color="white" onClick={() => router.back()} />
                <HeaderSearch />
            </div>

            <div className="container !pt-2.5">
                <h3 className='mb-[15px] text-[21px] font-bold'>Sports</h3>

                <h4>{t('Shop by category')}</h4>


            </div>
            <CategoryFilter
                items={parent_categories}
                {...{ activeCategory, setActiveCategory }}
            />

            <div className="container">
                <div className='my-[15px] h-[1px] bg-[#e4e7e9]'></div>
            </div>

            <FooterMobile />
        </div>
    )
}

export default ProductsMobile