import React, {useState, useEffect} from 'react';
import {useTranslations} from "next-intl";
import Image from "next/image";

const DownloadApp = () => {
    const [deviceType, setDeviceType] = useState<'ios' | 'android' | null>(null);
    const t = useTranslations();

    // Device type detection
    useEffect(() => {
        const userAgent = navigator.userAgent.toLowerCase();
        const isIOS = /iphone|ipad|ipod/.test(userAgent);
        const isAndroid = /android/.test(userAgent);

        if (isIOS) {
            setDeviceType('ios');
        } else if (isAndroid) {
            setDeviceType('android');
        }
    }, []);

    const handleAppAction = () => {
        // First try to open the app
        const appUrl = 'fitvibe://';
        const iframe = document.createElement('iframe');
        iframe.style.display = 'none';
        iframe.src = appUrl;

        document.body.appendChild(iframe);

        // Set timeout to detect if app opened
        const timeout = setTimeout(() => {
            document.body.removeChild(iframe);
            // App is not installed, redirect to store
            if (deviceType === 'ios') {
                window.open('https://apps.apple.com/us/app/fitvibe-app/id6751524415', '_blank');
            } else if (deviceType === 'android') {
                window.open('https://play.google.com/store/apps/details?id=com.fitvibe', '_blank');
            }
        }, 2000);

        // If app is installed, it will open and this won't execute
        const handleBlur = () => {
            clearTimeout(timeout);
            document.body.removeChild(iframe);
            window.removeEventListener('blur', handleBlur);
        };

        window.addEventListener('blur', handleBlur);
    };

    return (
        <div className='min-[1100px]:hidden'>
            {deviceType && (
                <div className='download-mobile-app h-[60px] w-full bg-gradient-to-r from-primary to-primary/90 flex items-center justify-between px-4 min-[1100px]:hidden'>
                    {/* Left side - App info */}
                    <div className="flex items-center space-x-3">
                        {/* App Icon */}
                        <div className="w-10 min-w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center relative overflow-hidden">
                            <div className="w-full h-full bg-white rounded-xl flex items-center justify-center p-1.5">
                                <Image
                                    src="/icons/short-logo.svg"
                                    alt="FitVibe Logo"
                                    width={24}
                                    height={18}
                                    className="w-6 h-auto"
                                />
                            </div>
                        </div>

                        {/* App Text */}
                        <div className="flex flex-col">
                            <h3 className="text-white font-semibold text-sm leading-tight">
                                {t('FitVibe: Vitamins & Supplements')}
                            </h3>
                            <p className="text-white/80 text-xs">
                                {deviceType === 'ios'
                                    ? t('Open in FitVibe app')
                                    : t('Open in FitVibe app')
                                }
                            </p>
                        </div>
                    </div>

                    {/* Right side - Open button */}
                    <button
                        onClick={handleAppAction}
                        className="bg-white text-primary px-6 py-2 rounded-full text-sm font-semibold hover:bg-gray-100 transition-colors shadow-sm"
                    >
                        {t('Open')}
                    </button>
                </div>
            )}
        </div>
    );
};

export default DownloadApp;
