'use client';

import React from 'react';

type DrawerProps = {
    isOpen: boolean;
    onClose: () => void;
    children: React.ReactNode;
};

export const Drawer: React.FC<DrawerProps> = ({ isOpen, onClose, children }) => {
    return (
        <>
            {/* Overlay */}
            <div
                onClick={onClose}
                className={`fixed inset-0 bg-black/50 z-40 transition-opacity ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
                    }`}
            />

            {/* Drawer */}
            <div
                className={`fixed top-0 right-0 w-full max-w-[600px] h-full bg-white z-50 shadow-lg transform transition-transform duration-300 overflow-y-auto ${isOpen ? 'translate-x-0' : 'translate-x-full'
                    }`}
            >
                {children}
            </div>
        </>
    );
};
