"use client"

import type React from "react"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Star, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form"
import { Textarea } from "@/components/ui/textarea"

const reviewSchema = z.object({
    rating: z.number().min(1, "Please select a rating").max(5),
    review: z.string().min(10, "Review must be at least 10 characters long"),
})

type ReviewFormData = z.infer<typeof reviewSchema>

interface ReviewModalProps {
    trigger?: React.ReactNode
    onSubmit?: (data: ReviewFormData) => void
}

export default function ReviewModal({ trigger, onSubmit }: ReviewModalProps) {
    const [open, setOpen] = useState(false)
    const [hoveredStar, setHoveredStar] = useState<number | null>(null)

    const form = useForm<ReviewFormData>({
        resolver: zodResolver(reviewSchema),
        defaultValues: {
            rating: 0,
            review: "",
        },
    })

    const handleSubmit = (data: ReviewFormData) => {
        console.log("Review submitted:", data)
        onSubmit?.(data)
        setOpen(false)
        form.reset()
    }

    const handleStarClick = (rating: number) => {
        form.setValue("rating", rating)
    }

    const currentRating = form.watch("rating")

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                {trigger || (
                    <Button variant="outline" className="bg-blue-500 text-white hover:bg-blue-600">
                        Sharh yozish
                    </Button>
                )}
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px] p-0">
                <div className="relative bg-white rounded-lg">
                    <button
                        onClick={() => setOpen(false)}
                        className="absolute right-4 top-4 z-10 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                    >
                        <X className="h-6 w-6" />
                        <span className="sr-only">Close</span>
                    </button>

                    <DialogHeader className="px-6 pt-6 pb-4">
                        <DialogTitle className="text-xl font-semibold text-gray-900">Sharh yozish</DialogTitle>
                    </DialogHeader>

                    <div className="px-6 pb-6">
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
                                <div>
                                    <h3 className="text-sm font-medium text-gray-700 mb-3">Baholash</h3>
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
                                    <h3 className="text-sm font-medium text-gray-700 mb-3">Sharh</h3>
                                    <FormField
                                        control={form.control}
                                        name="review"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormControl>
                                                    <Textarea
                                                        placeholder="Sharhingizni yozing..."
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
                                    className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 rounded-lg"
                                >
                                    Baholash
                                </Button>
                            </form>
                        </Form>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}
