"use client";
import React, { useEffect, useState } from 'react';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { getCategories } from '@/lib/api/getCategories';
import { get } from 'lodash';
import { useLocale, useTranslations } from 'next-intl';
import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/utils';
import { Menu } from 'lucide-react';
import {useSystem} from "@/context/system-context";

const CategoriesTabs = () => {
    const t = useTranslations();
    const locale = useLocale();
    const [activeTab, setActiveTab] = useState<'products' | 'blog'>('products');
    const [categories, setCategories] = useState<any>({ data: [] });
    const [loading, setLoading] = useState(true);
    const { system } = useSystem();
    const selectedShop = get(system, 'selectedShop');

    const fetchCategories = async (type: 'products' | 'blog') => {
        setLoading(true);
        try {
            const extra: any = { root: 1 };

            // Add type parameter for blog categories
            if (type === 'blog') {
                extra.type = 2;
            }
            if(type === 'products'){
                extra.shop_id = get(selectedShop, 'id')
            }

            const params = {
                limit: 1000,
                sort: "sort",
                include: "file,children",
                extra,
            };

            const result = await getCategories(params);
            setCategories(result);
        } catch (error) {
            console.error('Error fetching categories:', error);
            setCategories({ data: [] });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories(activeTab);
    }, [activeTab]);

    const handleTabChange = (tab: 'products' | 'blog') => {
        setActiveTab(tab);
    };

    return (
        <div>
            {/* Tabs */}
            <Tabs
                value={activeTab}
                onValueChange={(value) => handleTabChange(value as 'products' | 'blog')}
                className="w-full"
            >
                <TabsList className="grid w-full grid-cols-2 mb-6 bg-[#F7F8F7] p-2.5 h-auto rounded-[12px]">
                    <TabsTrigger
                        value="products"
                        className={cn(
                            "data-[state=active]:bg-white font-semibold text-base text-[#000000] data-[state=active]:text-[#FF385C] data-[state=active]:shadow-none border-b-2 border-transparent rounded-[10px] pb-2 cursor-pointer"
                        )}
                    >
                        Товары
                    </TabsTrigger>
                    <TabsTrigger
                        value="blog"
                        className={cn(
                            "data-[state=active]:bg-white font-semibold text-base text-[#000000] data-[state=active]:text-[#FF385C] data-[state=active]:shadow-none border-b-2 border-transparent rounded-[10px] pb-2 cursor-pointer"
                        )}
                    >
                        Центр здоровья
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="products" className="mt-0">
                    {loading ? (
                        <div className="flex items-center justify-center py-8">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#ff385c]"></div>
                        </div>
                    ) : (
                        <>
                            {/* All Categories Link */}
                            <Link href="/products" className="block">
                                    <div className="rounded-lg bg-white hover:bg-gray-50 transition-colors">
                                        <div className="pb-8">
                                            <div className='flex items-center gap-5'>
                                                <Menu className="w-6 h-6 text-gray-600" />
                                                <p className='text-base font-medium text-gray-900'>Все категории</p>
                                            </div>
                                        </div>
                                    </div>
                                </Link>

                            <Accordion
                                type="single"
                                collapsible
                                className="w-full"
                                defaultValue="item-1"
                            >
                                {get(categories, 'data', []).map((category: any) => (
                                <AccordionItem key={category.id} value={`item-${category.id}`} className='pb-8'>
                                    <AccordionTrigger>
                                        <div className='flex items-center gap-5'>
                                            {get(category, `file.thumbnails.normal.src`) && (
                                                <Image
                                                    src={get(category, `file.thumbnails.normal.src`)}
                                                    alt={get(category, `name_${locale}`, "Icon")}
                                                    width={24}
                                                    height={24}
                                                />
                                            )}
                                            <p className='text-base font-medium'>{get(category, `name_${locale}`)}</p>
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent className="pt-3 pl-12 flex flex-col gap-4 text-balance">
                                        <Link href={`/products/${category.slug}`}>
                                            {t("Все товары")}: {get(category, `name_${locale}`)}
                                        </Link>
                                        {category.children && category.children.map((child: any) => (
                                            <Link href={`/products/${child.slug}`} key={child.id}>
                                                {get(child, `name_${locale}`)}
                                            </Link>
                                        ))}
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                        </>
                    )}
                </TabsContent>

                <TabsContent value="blog" className="mt-0">
                    {loading ? (
                        <div className="flex items-center justify-center py-8">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#ff385c]"></div>
                        </div>
                    ) : (
                        <>
                            {/* All Categories Link */}
                            <Link href="/blogs" className="block">
                                    <div className="rounded-lg bg-white hover:bg-gray-50 transition-colors">
                                        <div className="pb-8">
                                            <div className='flex items-center gap-5'>
                                                <Menu className="w-6 h-6 text-gray-600" />
                                                <p className='text-base font-medium text-gray-900'>Все категории</p>
                                            </div>
                                        </div>
                                    </div>
                                </Link>

                            <Accordion
                                type="single"
                                collapsible
                                className="w-full"
                                defaultValue="item-1"
                            >
                                {get(categories, 'data', []).map((category: any) => (
                                <AccordionItem key={category.id} value={`item-${category.id}`} className='pb-8'>
                                    <AccordionTrigger>
                                        <div className='flex items-center gap-5'>
                                            {get(category, `file.thumbnails.normal.src`) && (
                                                <Image
                                                    src={get(category, `file.thumbnails.normal.src`)}
                                                    alt={get(category, `name_${locale}`, "Icon")}
                                                    width={24}
                                                    height={24}
                                                />
                                            )}
                                            <p className='text-base font-medium'>{get(category, `name_${locale}`)}</p>
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent className="pt-3 pl-12 flex flex-col gap-4 text-balance">
                                        <Link href={`/blogs/categories/${category.slug}`}>
                                            {t("All articles")}: {get(category, `name_${locale}`)}
                                        </Link>
                                        {category.children && category.children.map((child: any) => (
                                            <Link href={`/blogs/categories/${child.slug}`} key={child.id}>
                                                {get(child, `name_${locale}`)}
                                            </Link>
                                        ))}
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                        </>
                    )}
                </TabsContent>
            </Tabs>
        </div>
    );
};

export default CategoriesTabs;
