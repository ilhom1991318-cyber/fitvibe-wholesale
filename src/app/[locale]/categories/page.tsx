import FooterMobile from '@/components/footer/footer-mobile'
import HeaderMobile from '@/components/header/header-mobile'
import React from 'react'
import CategoriesTabs from './categories-tabs'


const Categories = async () => {
    return (
        <div>
            <HeaderMobile />
            <div className='container'>
                <h1 className='mt-4 mb-4 text-[20px] font-bold leading-[1]'>Категории</h1>
                <CategoriesTabs />
            </div>
            <FooterMobile />
        </div>
    )
}

export default Categories
