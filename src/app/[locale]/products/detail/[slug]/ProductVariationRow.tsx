import React, {useEffect, useState} from 'react';
import {get} from "lodash";
import { useRouter } from "next/navigation";

const ProductVariationRow = ({variations, option, secondOption, locale, secondVariations}) => {
    const router = useRouter();

    const [result, setResult] = useState([])
    const uniqueArr = [...new Set(Object.values(variations))];

    useEffect(() => {
        if(secondVariations){
            const result = Object.keys(secondVariations).filter(key => secondVariations[key] === secondOption.value);
            setResult(result)
        }
    }, [])

    return (
        <div className='mb-6'>
            <div className="flex items-center gap-2 mb-2 text-[18px] leading-[1]">
                <span className="text-[#1a1a1a] font-bold">{get(option, `option.name_${locale}`)}:</span>
                <span className="text-[#1a1a1a]">{option.value}</span>
            </div>
            <div className="flex flex-wrap gap-3 text-[18px] font-semibold text-[#000000]">
                {Object.values(uniqueArr).map((v, index) => {
                    const slugs = Object.keys(variations).filter(key => variations[key] === v);
                    const hasCommon = result.some(item => slugs.includes(item));

                    return(
                        <button
                            disabled={!hasCommon}
                            key={index}
                            onClick={() => {
                                router.push(`/products/detail/${slugs[0]}`);
                            }}
                            className={`px-5 py-[10px] rounded-[18px] border text-center
                                ${option.value === v ? "border-[#ff4d6d]" : "border-[#e0e0e0]"}
                                ${!hasCommon ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
                              `}
                            >
                            <div className="text-[#1a1a1a]">
                                {v as string}
                            </div>
                        </button>
                    )
                })}
            </div>

        </div>
    );
};

export default ProductVariationRow;
