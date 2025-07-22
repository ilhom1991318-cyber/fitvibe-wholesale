import Filter from "@/app/[locale]/products/components/filter";
import { Funnel } from "lucide-react";
import { useParams } from "next/navigation";
import React from "react";

interface FilterModalProps {
    isOpen: boolean;
    onClose: () => void;
    onApply: () => void;
}

const FilterModal: React.FC<FilterModalProps> = ({ isOpen, onClose, onApply }) => {
    const params = useParams<{ slug: string; locale: "uz" | "ru" | "en" }>();
    const slug = params.slug;
    return (
        isOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
                <div className="bg-white w-full max-w-md p-6 rounded-lg shadow-lg">
                    <div className="flex items-center justify-center gap-[5px] mb-6 text-[#456558]">
                        <Funnel size={24} />
                        <h4 className="font-semibold text-[21px]">Filters</h4>
                    </div>
                    <div className="max-h-[80vh] overflow-y-auto">
                        <Filter slug={slug} className="max-w-full w-full h-full px-0 [&_.filter-title]:hidden" />
                    </div>

                    <div className="grid grid-cols-2 gap-4 mt-6">
                        <button
                            className="px-4 py-[15px] font-medium text-sm border border-[#1417214D] rounded-[27px] text-[#141721]"
                            onClick={onClose}
                        >
                            Cancel
                        </button>
                        <button
                            className="px-4 py-[15px] font-medium text-sm border border-[#1417214D] rounded-[27px] text-white bg-[#FF385C]"
                            onClick={() => onApply()}
                        >
                            Apply
                        </button>
                    </div>
                </div>
            </div>
        )
    );
};

export default FilterModal;