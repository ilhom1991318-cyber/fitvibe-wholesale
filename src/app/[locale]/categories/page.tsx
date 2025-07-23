import FooterMobile from '@/components/footer/footer-mobile'
import HeaderMobile from '@/components/header/header-mobile'
import React from 'react'
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
import { getCategories } from '@/lib/api/getCategories'
import { get } from 'lodash'
import { getLocale, getTranslations } from 'next-intl/server';
import Image from 'next/image'
import { Link } from '@/i18n/navigation'


const Categories = async () => {
    const t = await getTranslations()
    const locale = await getLocale(); // directly get current locale

    const categories = await getCategories({
        limit: 1000,
        sort: "sort",
        include: "file,children",
        extra: { root: 1 },
    })

    return (
        <div>
            <HeaderMobile />
            <div className='container'>
                <h1 className='mt-4 mb-8 text-[20px] font-bold leading-[1]'>Товары по категориям</h1>
                <Accordion
                    type="single"
                    collapsible
                    className="w-full"
                    defaultValue="item-1"
                >
                    {
                        get(categories, 'data', []).map((category) => {

                            return <AccordionItem key={category.id} value={`item-${category.id}`} className='pb-8'>
                                <AccordionTrigger>
                                    <div className='flex items-center gap-5'>
                                        {get(category, `file.thumbnails.normal.src`) && <Image src={get(category, `file.thumbnails.normal.src`)} alt={get(category, `name_${locale}`, "Icon")} width={24} height={24} />}
                                        <p className='text-base font-medium'>{get(category, `name_${locale}`)}</p>
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="pt-3 pl-12 flex flex-col gap-4 text-balance">
                                    <Link href={`/products/${category.slug}`}>
                                        {t("Все товары")}: {get(category, `name_${locale}`)}
                                    </Link>
                                    {category.children && category.children.map((child) => (
                                        <Link href={`/products/${child.slug}`} key={child.id}>{get(child, `name_${locale}`)}</Link>
                                    ))}
                                </AccordionContent>
                            </AccordionItem>
                        })
                    }

                </Accordion>
            </div>
            <FooterMobile />
        </div>
    )
}

export default Categories
