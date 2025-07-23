"use client";

import type React from "react";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import api from "@/lib/api/axios";
import { toast } from "react-toastify";
import { useLocale, useTranslations } from "next-intl";

const reviewSchema = z.object({
    rating: z.number().min(1, "Please select a rating").max(5),
    review: z.string().min(10, "Review must be at least 10 characters long"),
});

type ReviewFormData = z.infer<typeof reviewSchema>;

interface ReviewModalProps {
    productId: number;
}

export default function ReviewModal({ productId }: ReviewModalProps) {
    const t = useTranslations()
    const locale = useLocale()
    const [open, setOpen] = useState(false);
    const [hoveredStar, setHoveredStar] = useState<number | null>(null);

    const form = useForm<ReviewFormData>({
        resolver: zodResolver(reviewSchema),
        defaultValues: {
            rating: 0,
            review: "",
        },
    });

    const handleSubmit = async (data: ReviewFormData) => {
        const requestBody = {
            order_good_id: productId,
            review: data.review,
            rating: data.rating,
        };

        try {
            await api.post(
                `/profile/add-review?&_f=json&_l=${locale}`,
                requestBody
            );
            toast.success(t("Sharh muvaffaqiyatli yuborildi"));

            setOpen(false);
            form.reset();
        } catch (error) {
            console.error("Error submitting review:", error.response.data.errorMessage);
            toast.error(t(error.response.data.errorMessage));
        }
    };

    const handleStarClick = (rating: number) => {
        form.setValue("rating", rating);
    };

    const currentRating = form.watch("rating");

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button
                    variant="ghost"
                    className="p-0 text-blue-500 cursor-pointer hover:bg-transparent"
                >
                    {t("Sharh yozish")}
                </Button>
            </DialogTrigger>
            <DialogContent className="!max-w-[600px] w-full max-[650px]:w-[calc(100vw-40px)] p-0 !rounded-[24px] overflow-hidden">
                <div className="relative bg-white">
                    <DialogHeader className="px-6 pt-6 pb-4">
                        <DialogTitle className="text-2xl font-semibold text-gray-900 max-[550px]:text-xl">
                            {t("Sharh yozish")}
                        </DialogTitle>
                    </DialogHeader>

                    <div className="px-6 pb-6">
                        <Form {...form}>
                            <form
                                onSubmit={form.handleSubmit(handleSubmit)}
                                className="space-y-6"
                            >
                                <div>
                                    <h3 className="text-sm font-medium text-gray-700 mb-3">
                                        {t("Baholash")}
                                    </h3>
                                    <FormField
                                        control={form.control}
                                        name="rating"
                                        render={() => (
                                            <FormItem>
                                                <FormControl>
                                                    <div className="flex gap-1">
                                                        {[1, 2, 3, 4, 5].map((star) => (
                                                            <button
                                                                key={star}
                                                                type="button"
                                                                className="focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 rounded"
                                                                onClick={() => handleStarClick(star)}
                                                                onMouseEnter={() => setHoveredStar(star)}
                                                                onMouseLeave={() => setHoveredStar(null)}
                                                            >
                                                                <Star
                                                                    className={`h-8 w-8 transition-colors ${star <= (hoveredStar || currentRating)
                                                                        ? "fill-yellow-400 text-yellow-400"
                                                                        : "fill-gray-200 text-gray-200"
                                                                        }`}
                                                                />
                                                            </button>
                                                        ))}
                                                    </div>
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                <div>
                                    <h3 className="text-sm font-medium text-gray-700 mb-3">
                                        {t("Sharh")}
                                    </h3>
                                    <FormField
                                        control={form.control}
                                        name="review"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormControl>
                                                    <Textarea
                                                        placeholder={t("Sharhingizni yozing")}
                                                        className="min-h-[120px] resize-none border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                <Button
                                    type="submit"
                                    className="w-full h-[56px] bg-blue-500 hover:bg-blue-600 text-white font-medium text-lg py-3 rounded-[40px] cursor-pointer max-[550px]:text-base max-[550px]:h-[48px]"
                                    size="lg"
                                >
                                    {t("Baholash")}
                                </Button>
                            </form>
                        </Form>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
