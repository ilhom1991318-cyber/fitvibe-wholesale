import Filter from "@/app/[locale]/products/components/filter";
import { Funnel } from "lucide-react";
import { useParams } from "next/navigation";
import React, { useEffect } from "react";

interface FilterModalProps {
    isOpen: boolean;
    onClose: () => void;
    onApply: () => void;
}

const FilterModal: React.FC<FilterModalProps> = ({ isOpen, onClose, onApply }) => {
    const params = useParams<{ slug: string; locale: "uz" | "ru" | "en" }>();
    const slug = params.slug;

    useEffect(() => {
        if (isOpen) {
            // Disable body scrolling
            document.body.style.overflow = "hidden";
        } else {
            // Enable body scrolling
            document.body.style.overflow = "";
        }

        // Cleanup on unmount
        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    return (
        isOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
                <div className="h-full bg-white w-full max-w-md p-6 shadow-lg">
                    <div className="flex items-center justify-center gap-[5px] mb-6 text-[#456558]">
                        <Funnel size={24} />
                        <h4 className="font-semibold text-[21px]">Фильтр</h4>
                    </div>
                    <div className="max-h-[75vh] overflow-y-auto scrollbar-none border-t-gray-200 border-t-1 border-b-1 pt-5">
                        <Filter slug={slug} className="max-w-full w-full h-full px-0 [&_.filter-title]:hidden" />
                    </div>

                    <div className="grid grid-cols-2 gap-4 mt-6">
                        <button
                            className="px-4 py-[15px] font-medium text-sm border border-[#1417214D] rounded-[27px] text-[#141721]"
                            onClick={onClose}
                        >
                            Отменить
                        </button>
                        <button
                            className="px-4 py-[15px] font-medium text-sm border border-[#1417214D] rounded-[27px] text-white bg-[#FF385C]"
                            onClick={() => onApply()}
                        >
                            Применить
                        </button>
                    </div>
                </div>
            </div>
        )
    );
};

export default FilterModal;
