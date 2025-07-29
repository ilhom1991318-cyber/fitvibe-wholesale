// 'use client';

// import React from 'react';

// type DrawerProps = {
//     isOpen: boolean;
//     onClose: () => void;
//     children: React.ReactNode;
// };

// export const Drawer: React.FC<DrawerProps> = ({ isOpen, onClose, children }) => {
//     return (
//         <>
//             {/* Overlay */}
//             <div
//                 onClick={onClose}
//                 className={`fixed inset-0 bg-black/50 z-100 transition-opacity ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
//                     }`}
//             />

//             {/* Drawer */}
//             <div
//                 className={`fixed top-0 right-0 w-full max-w-[615px] h-full bg-white z-1000 shadow-lg transform transition-transform duration-300 overflow-y-auto ${isOpen ? 'translate-x-0' : 'translate-x-full'
//                     }`}
//             >
//                 {children}
//             </div>
//         </>
//     );
// };

'use client';

import React, { useEffect, useState } from 'react';

type DrawerProps = {
    isOpen: boolean;
    onClose: () => void;
    children: React.ReactNode;
};

export const Drawer: React.FC<DrawerProps> = ({ isOpen, onClose, children }) => {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        handleResize(); // Run on mount
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const drawerClasses = isMobile
        ? `fixed bottom-0 left-0 w-full h-[90vh] bg-white z-[1000] rounded-t-2xl shadow-lg transform transition-transform duration-300 ${isOpen ? 'translate-y-0' : 'translate-y-full'
        }`
        : `fixed top-0 right-0 w-full max-w-[615px] h-full bg-white z-[1000] shadow-lg transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'
        }`;

    return (
        <>
            {/* Overlay */}
            <div
                onClick={onClose}
                className={`fixed inset-0 bg-black/50 z-[999] transition-opacity duration-300 ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
                    }`}
                aria-hidden="true"
            />

            {/* Drawer */}
            <div
                role="dialog"
                aria-modal="true"
                onClick={(e) => e.stopPropagation()}
                className={drawerClasses}
            >
                {/* Optional mobile drag handle */}
                {isMobile && (
                    <div className="w-full flex justify-center pt-3">
                        <div className="w-10 h-1.5 bg-gray-300 rounded-full" />
                    </div>
                )}
                <div className="overflow-y-auto h-full">{children}</div>
            </div>
        </>
    );
};
