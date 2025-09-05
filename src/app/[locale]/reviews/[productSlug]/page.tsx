"use client";
import { useRouter } from '@/i18n/navigation'
import { getSingleProduct } from '@/lib/api/getProducts';
import { getReviews, getReviewsCounts } from '@/lib/api/reviews';
import { ReviewCounts } from '@/types/reviews';
import { TLang } from '@/types/system';
import { get } from 'lodash';
import { ArrowLeft } from 'lucide-react'
import { useLocale } from 'next-intl';
import { useParams } from 'next/navigation';
import React, { useEffect, useState } from 'react'
import { useSystem } from '@/context/system-context';

const ProductReviews = () => {
    const router = useRouter()
    const { productSlug } = useParams();
    const locale = useLocale()
    const { system } = useSystem()
    const selectedShop = get(system, 'selectedShop')

    const [productData, setProductData] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [totalReviews, setTotalReviews] = useState(0);
    const [ratings, setRatings] = useState<ReviewCounts | null>(null)
    const [avgRating, setAvgRating] = useState(0)

    useEffect(() => {
        getSingleProduct(productSlug as string, locale as TLang, get(selectedShop, 'id')).then((productData) => {
            setProductData(productData);
        })
    }, [locale, productSlug, selectedShop])


    useEffect(() => {
        if (productData?.id) {
            getReviews({
                filter: {
                    product_id: productData?.id,
                },
                limit: 1000,
                include: "user",
            }).then((res) => {
                setReviews(res.data);
                setTotalReviews(res.total);
            })

            getReviewsCounts(productData?.id).then((res) => {
                setRatings(res);
                let counter = 0;
                const totalRating = Object.entries(res).reduce((acc, [rating, count]) => {
                    counter += count;
                    return acc + parseInt(rating) * count;
                }, 0);


                const average = totalRating / counter;
                if (isNaN(average)) {
                    setAvgRating(0);
                } else {
                    setAvgRating(average);
                }
            });
        }
    }, [productData?.id])


    return (
        <div>
            <div className="sticky top-0 w-full z-10 min-[1100px]:hidden flex gap-6 items-center p-[13px_16px] bg-primary">
                <ArrowLeft size={24} color="white" onClick={() => router.back()} />
                <h2 className="text-base font-bold text-white">Product reviews</h2>
            </div>

            <div className="container">
                <h1 className='my-5 font-semibold'>{get(productData, `name`)}</h1>
            </div>

            <div className="container">
                {/* Customer Reviews Section */}
                <div className="mb-7.5 border-t border-[#e0e0e0] pt-8">
                    <h2 className="text-xl font-bold text-[#1a1a1a] mb-6">
                        Customer reviews
                    </h2>

                    <div className="flex gap-8 items-start max-[900px]:flex-col max-[900px]:items-stretch">
                        {/* Rating Summary */}
                        <div className="max-w-[365px] p-5 w-full shrink-0 border border-[#DCDCDC] rounded-[10px]">
                            <div className="flex items-center gap-3 mb-6">
                                <span className="text-3xl font-bold text-[#1a1a1a]">{avgRating.toFixed(1)}</span>
                                <span className="text-[#7d7d7d] text-sm">({totalReviews})</span>
                                <div className="flex">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <svg
                                            key={star}
                                            className="w-5 h-5 text-[#ff9017]"
                                            fill="currentColor"
                                            viewBox="0 0 20 20"
                                        >
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                    ))}
                                </div>
                            </div>

                            {/* Rating Breakdown */}
                            <div className="space-y-2">
                                {Object.entries(ratings || {}).map(([star, count]) => {
                                    const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0; // Calculate percentage
                                    return (
                                        <div key={star} className="flex items-center gap-3">
                                            <span className="text-sm text-[#1a1a1a] w-16">{star} stars ({count})</span>
                                            <div className="flex-1 h-2 bg-[#f0f0f0] rounded-full overflow-hidden">
                                                <div
                                                    className="bg-[#ff4d6d] h-full"
                                                    style={{ width: `${percentage}%` }} // Set width dynamically
                                                ></div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Individual Reviews */}
                        <div className="space-y-6 grow">
                            {reviews.map((review) => (
                                <div key={review.id} className="border border-[#e0e0e0] rounded-lg p-4">
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="w-8 h-8 rounded-full bg-[#ff4d6d] flex items-center justify-center text-white font-bold text-sm">
                                            {review.user.name.charAt(0)}
                                        </div>
                                        <span className="text-[#1a1a1a] font-medium">{review.user.name}</span>
                                    </div>
                                    <div className="flex mb-3">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <svg
                                                key={star}
                                                className={`w-4 h-4 ${star <= review.rating ? "text-[#ff9017]" : "text-[#e0e0e0]"}`}
                                                fill="currentColor"
                                                viewBox="0 0 20 20"
                                            >
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                            </svg>
                                        ))}
                                    </div>
                                    <p className="text-sm text-[#1a1a1a]">{review.review}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProductReviews