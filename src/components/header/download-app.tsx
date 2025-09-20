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
        if (deviceType === 'ios') {
            // For iOS, use a more reliable approach
            const appUrl = 'fitvibe://';
            const fallbackUrl = 'https://apps.apple.com/us/app/fitvibe-app/id6751524415';
            
            // Try to open the app directly
            const startTime = Date.now();
            
            // Create a temporary link and click it
            const link = document.createElement('a');
            link.href = appUrl;
            link.style.display = 'none';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            // Check if the app opened by monitoring page visibility
            const checkAppOpened = () => {
                const timeElapsed = Date.now() - startTime;
                
                // If enough time has passed and we're still visible, app probably didn't open
                if (timeElapsed > 1000 && !document.hidden) {
                    window.location.href = fallbackUrl;
                }
            };
            
            // Listen for page visibility changes
            const handleVisibilityChange = () => {
                if (document.hidden) {
                    // Page became hidden, app likely opened
                    document.removeEventListener('visibilitychange', handleVisibilityChange);
                } else {
                    // Page became visible again, check if we should redirect
                    setTimeout(checkAppOpened, 500);
                }
            };
            
            document.addEventListener('visibilitychange', handleVisibilityChange);
            
            // Fallback timeout
            setTimeout(() => {
                document.removeEventListener('visibilitychange', handleVisibilityChange);
                if (!document.hidden) {
                    window.location.href = fallbackUrl;
                }
            }, 2000);
            
        } else if (deviceType === 'android') {
            // For Android, use the iframe method (works better on Android)
            const appUrl = 'fitvibe://';
            const iframe = document.createElement('iframe');
            iframe.style.display = 'none';
            iframe.src = appUrl;

            document.body.appendChild(iframe);

            // Set timeout to detect if app opened
            const timeout = setTimeout(() => {
                document.body.removeChild(iframe);
                // App is not installed, redirect to store
                window.open('https://play.google.com/store/apps/details?id=com.fitvibe', '_blank');
            }, 2000);

            // If app is installed, it will open and this won't execute
            const handleBlur = () => {
                clearTimeout(timeout);
                document.body.removeChild(iframe);
                window.removeEventListener('blur', handleBlur);
            };

            window.addEventListener('blur', handleBlur);
        }
    };

    return (
        <div className='min-[1100px]:hidden'>
            {deviceType && (
                <div className='download-mobile-app h-[60px] w-full bg-gradient-to-r from-primary to-primary/90 flex items-center justify-between px-4 min-[1100px]:hidden'>
                    {/* Left side - App info */}
                    <div className="flex items-center space-x-3">
                        {/* App Icon */}
                        <div className="w-10 min-w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center relative overflow-hidden">
                            <div className="w-full h-full bg-white rounded-xl flex items-center justify-center">
                                <img
                                    src="/small-logo.webp"
                                    alt="Fitvibe Logo"
                                    className="w-full h-full"
                                />
                            </div>
                        </div>

                        {/* App Text */}
                        <div className="flex flex-col">
                            <h3 className="text-white font-semibold text-sm leading-tight">
                                {t('Fitvibe: Vitamins & Supplements')}
                            </h3>
                            <p className="text-white/80 text-xs">
                                {deviceType === 'ios'
                                    ? t('Open in Fitvibe app')
                                    : t('Open in Fitvibe app')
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
