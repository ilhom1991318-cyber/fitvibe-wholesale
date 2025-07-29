import React from 'react';
import {Card} from "@/components/ui/card";
import get from "lodash/get";
import { Check, Plus, ShoppingCart } from "lucide-react"
import {Button} from "@/components/ui/button";

const Recommended = ({recommended_products}) => {
    return (
        <div className='mt-[30px]'>

            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-6" style={{width: 'calc(100% + 320px)'}}>
                <div className="flex justify-center">
                    {recommended_products.map((product, index) => (
                        <div key={product.id} className="flex items-center">
                            <Card className="w-[120px] h-[150px] border-2 border-blue-500 rounded-lg flex flex-col items-center justify-center p-2 relative">
                                <div className="absolute top-2 right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                                    <Check className="w-4 h-4 text-white" />
                                </div>
                                <img
                                    src={get(product, 'file.thumbnails.small.src')}
                                    alt={`Продукт ${product.id}`}
                                    className="w-20 h-20 object-contain"
                                />
                            </Card>
                            {index < recommended_products.length - 1 && (
                                <div className="flex items-center justify-center w-6 h-6 bg-blue-500 rounded-full text-white text-lg font-light mx-2 lg:mx-3">
                                    <Plus className="w-4 h-4" />
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <div className="w-full lg:w-[350px] bg-blue-50 rounded-lg p-6 flex-shrink-0" style={{flex: 1}}>
                    <div className="flex items-center mb-4">
                        <span className="w-2.5 h-2.5 bg-green-500 rounded-full mr-2"></span>
                        <span className="text-base font-semibold text-gray-800">Текущие товары ({recommended_products.length})</span>
                    </div>

                    <div className="space-y-2 mb-6">
                        {recommended_products.map((item, index) => (
                            <div key={index} className="flex items-start gap-2">
                                <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-1" />
                                <span className="text-sm text-gray-700 leading-tight whitespace-nowrap overflow-hidden text-ellipsis">
                                    {get(item, 'translate.name')}
                                  </span>
                            </div>
                        ))}
                    </div>

                    {/*<div className="flex justify-between items-center border-t border-blue-200 pt-4 mb-4">*/}
                    {/*    <span className="text-lg text-gray-800">Всего:</span>*/}
                    {/*    <span className="text-xl font-bold text-blue-600">{total.toLocaleString("ru-RU")} сум</span>*/}
                    {/*</div>*/}

                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg flex items-center justify-center">
                        <ShoppingCart className="w-5 h-5 mr-2" />
                        Добавить в корзину
                    </Button>
                </div>
            </div>

        </div>
    );
};

export default Recommended;
