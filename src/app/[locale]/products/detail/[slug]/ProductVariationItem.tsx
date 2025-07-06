import React from 'react';
import {get, uniqBy} from "lodash";
import { useRouter } from "next/navigation";

const ProductVariationItem = ({option, variations, locale, otherOption, index}) => {
    const router = useRouter();

    const variants = get(variations, option.option_id);
    const variantsValues = variants ? Object.entries(variants).map(([key, value]) => ({ key, value })) : [];

    const variantsB = get(variations, otherOption.option_id);
    const variantsBValues = variantsB ? Object.entries(variantsB).map(([key, value]) => ({ key, value })) : [];
    const activeSlugs = variantsBValues.filter(v => v.value === otherOption.value);


    return (
        <div className='mb-6'>
            <div className="flex items-center gap-2 mb-2 text-[18px] leading-[1]">
                <span className="text-[#1a1a1a] font-bold">{get(option, `option.name_${locale}`)}:</span>
                <span className="text-[#1a1a1a]">{option.value}</span>
            </div>
            <div className='flex flex-wrap gap-3 text-[18px] font-semibold text-[#000000]'>
                {uniqBy(variantsValues, 'value').map((item, i) => {
                    const hasCommon = activeSlugs.find(a => a.key === item.key);
                    return(
                        <button
                            key={i}
                            onClick={() => {
                                router.push(`/products/detail/${item.key}`);
                            }}
                            className={`px-5 py-[10px] rounded-[18px] border text-center cursor-pointer
                                ${option.value === item.value ? "border-[#ff4d6d]" : hasCommon ? "border-gray-800" : "border-dashed border-gray-400"}
                              `}
                        >
                            <div className="text-[#1a1a1a]">
                                {item.value}
                            </div>
                        </button>
                    )
                })}
            </div>
        </div>
    );
};

export default ProductVariationItem;
