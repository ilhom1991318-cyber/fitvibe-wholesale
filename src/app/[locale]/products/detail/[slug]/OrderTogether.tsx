"use client"

import {useEffect, useState} from "react"
import Image from "next/image"
import { Plus, Check, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import axios from "axios";
import {useLocale} from "next-intl";
import get from "lodash/get";
import helpers from "@/helpers";
import { Checkbox } from "@/components/ui/checkbox" // Import shadcn/ui Checkbox

interface Product {
    id: string
    price: number
    image: string
    selected: boolean,
    translate: {
        name: string
    },
    file: any
}

export default function OrderTogether() {
    const locale = useLocale();
    const [items, setItems] = useState([])

    const loadProducts = () => {
        axios.get(`${process.env.NEXT_PUBLIC_API_URL}/products?sort=recommended&include=file,translate,promotionGroup&_f=json&_l=${locale}&_t=${Date.now()}`)
            .then(({data}) => {
                const items = data.data;

                function getRandomThree(arr) {
                    const shuffled = arr.sort(() => 0.5 - Math.random());
                    return shuffled.slice(0, 3);
                }
                const randomThree = getRandomThree(items);
                setProducts(randomThree.reduce((prev,curr) => [...prev, {...curr, selected: true}], []));
            })
            .catch(error => {
            })
    }

    useEffect(() => {
        loadProducts()
    }, [])

    const [products, setProducts] = useState<Product[]>([])

    const toggleProduct = (id: string) => {
        setProducts(products.map((product) => (product.id === id ? { ...product, selected: !product.selected } : product)))
    }

    const selectedProducts = products.filter((product) => product.selected)
    const totalPrice = selectedProducts.reduce((sum, product) => sum + Number(product.price), 0)

    return (
        <div className="my-5">
            {/* Header */}
            <div className="flex flex-col lg:flex-row gap-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-3">
                {/* Left section: Product List */}
                <div className="flex-1">
                    {/* Selected Items Count */}
                    <div className="flex items-center gap-2 mb-3">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span className="text-sm font-medium text-gray-700">Товары, которые часто заказывают вместе ({selectedProducts.length})</span>
                    </div>
                    {/* Product List with Images and Prices */}
                    <div className="space-y-2 mb-3">
                        {products.map((product) => (
                            <div key={product.id} className="flex items-center gap-2">
                                {/* Checkbox */}
                                <Checkbox
                                    id={`product-${product.id}`}
                                    checked={product.selected}
                                    onCheckedChange={() => toggleProduct(product.id)}
                                    className="flex-shrink-0"
                                />
                                {/* Product Image */}
                                <div className="w-7 h-9 bg-gray-50 rounded flex items-center justify-center flex-shrink-0 overflow-hidden">
                                    <Image
                                        src={product.file.thumbnails.small.src}
                                        alt={product.translate.name}
                                        width={20}
                                        height={28}
                                        className="object-contain"
                                    />
                                </div>
                                {/* Product Info - Name and Price on one line, price right-aligned */}
                                <label
                                    htmlFor={`product-${product.id}`}
                                    className="flex-1 min-w-0 flex justify-between items-baseline gap-1 cursor-pointer"
                                >
                                    <div className="text-xs text-gray-700 leading-tight line-clamp-1">{product.translate.name}</div>
                                    <div className="text-xs font-semibold text-blue-600 flex-shrink-0">
                                        сум{helpers.convertToReadable(product.price)}
                                    </div>
                                </label>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right section: Total & Button */}
                <div className="flex-shrink-0 w-full lg:w-64 border-t lg:border-t-0 lg:border-l border-blue-200 pt-3 lg:pl-3 lg:pt-0">
                    <div className="flex justify-between items-center mb-3">
                        <span className="text-sm font-medium text-gray-700">Всего:</span>
                        <span className="text-lg font-bold text-blue-600">сум{helpers.convertToReadable(totalPrice)}</span>
                    </div>
                    <Button
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium"
                        disabled={selectedProducts.length === 0}
                        size="sm"
                    >
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        Добавить в корзину
                    </Button>
                </div>
            </div>
        </div>
    )
}
