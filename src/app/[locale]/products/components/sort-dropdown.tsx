'use client';

import * as Select from '@radix-ui/react-select';
import { MdKeyboardArrowDown, MdCheck, MdClose } from 'react-icons/md';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useState, useEffect } from 'react';
import clsx from 'clsx';

const sortOptions = [
    { value: 'recommended', label: 'Рекомендовано' },
    { value: 'low_prices', label: 'Скидки' },
    { value: 'bestsellers', label: 'Бестселлеры' },
    { value: 'last_arrives', label: 'Новые поступления' },
    { value: 'low_sellers', label: 'Сегодня в трендах' },
];

const SortDropdown = () => {
    const router = useRouter();
    const searchParams = useSearchParams();

    const initialSort = searchParams.get('sort');
    const [selected, setSelected] = useState<string | undefined>(initialSort || undefined);

    // Sync with URL if user navigates
    useEffect(() => {
        const sort = searchParams.get('sort');
        setSelected(sort || undefined);
    }, [searchParams]);

    const handleChange = (value: string) => {
        const params = new URLSearchParams(searchParams.toString());

        if (value) {
            params.set('sort', value);
            setSelected(value);
        } else {
            params.delete('sort');
            setSelected(undefined);
        }

        router.push(`?${params.toString()}`);
    };

    const clearSort = () => handleChange('');

    return (
        <div className="relative w-[240px]">
            <Select.Root value={selected} onValueChange={handleChange}>
                <Select.Trigger
                    className="inline-flex items-center justify-between w-full px-4 py-2 bg-white text-sm text-gray-700 border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none"
                    aria-label="Sort"
                >
                    <Select.Value placeholder="Выберите сортировку" />
                    <div className="flex items-center gap-1">
                        {selected && (
                            <button
                                onPointerDown={(e) => e.preventDefault()}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    clearSort();
                                }}
                                className="hover:text-red-500 text-gray-400"
                                aria-label="Очистить"
                            >
                                <MdClose size={16} />
                            </button>
                        )}
                        <Select.Icon>
                            <MdKeyboardArrowDown size={18} />
                        </Select.Icon>
                    </div>
                </Select.Trigger>

                <Select.Portal>
                    <Select.Content
                        position="popper"
                        side="bottom"
                        sideOffset={4}
                        className="bg-white border border-gray-200 rounded-md shadow-lg z-50"
                    >
                        <Select.Viewport className="p-1">
                            {sortOptions.map((opt) => (
                                <Select.Item
                                    key={opt.value}
                                    value={opt.value}
                                    className={clsx(
                                        'text-sm text-gray-700 cursor-pointer select-none px-4 py-2 rounded-md hover:bg-gray-100',
                                        'focus:outline-none focus:bg-gray-100 flex items-center justify-between'
                                    )}
                                >
                                    <Select.ItemText>{opt.label}</Select.ItemText>
                                    <Select.ItemIndicator>
                                        <MdCheck size={16} className="text-primary" />
                                    </Select.ItemIndicator>
                                </Select.Item>
                            ))}
                        </Select.Viewport>
                    </Select.Content>
                </Select.Portal>
            </Select.Root>
        </div>
    );
};

export default SortDropdown;
