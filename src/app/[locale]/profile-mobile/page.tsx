"use client"
import FooterMobile from '@/components/footer/footer-mobile'
import { useUser } from '@/context/user-context'
import { Link } from '@/i18n/navigation'
import { get } from 'lodash'
import { ChevronRight, LogOut, Bell, User, MapPin, Lock, Package, Heart, Globe, Copy } from 'lucide-react'
import { useNotificationCount } from '@/hooks/useNotificationCount'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import React from 'react'
import { toast } from 'react-toastify'
import helpers from '@/helpers'

const ProfileMobile = () => {
    const { user } = useUser()
    const { unreadCount } = useNotificationCount()
    const t = useTranslations()
    return (
        <div className=''>
            <div className='flex gap-2.5 items-center bg-primary px-4 py-[13px]'>
                <div className='size-12 bg-white rounded-full overflow-hidden'>
                    <Image src={get(user, "file.thumbnails.normal.src", "/images/avatar-fallback.png")} alt='Avatar' width={48} height={48} className='rounded-full object-cover' />
                </div>

                <div>
                    <p className='mb-[5px] text-[21px] font-bold text-white leading-none'>{get(user, "name")}</p>
                    <p className='text-sm leading-none text-white'>{get(user, "phone")}</p>
                </div>
            </div>

            <div className="container !pt-2.5">
            {user?.referral_code && (
                    <div className='mb-4 bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden'>
                        {/* Header */}
                        <div className='px-4 py-3 border-b border-gray-100 bg-gray-50'>
                            <div className="flex items-center gap-2">
                                <Copy size={20} className="text-gray-600" />
                                <span className="text-lg font-semibold text-gray-900">{t("Referral ID")}</span>
                            </div>
                        </div>
                        
                        {/* Content */}
                        <div className='p-4'>
                            <div className="flex flex-col space-y-3">
                                <div className="">
                                    <div className="flex-1">
                                        <p className="text-lg font-mono font-semibold text-gray-900">{user.referral_code}</p>
                                        <p className="text-sm text-gray-500 mt-1">{t("Share this code with friends to earn rewards")}</p>
                                        <p className="text-sm text-gray-500 mt-1">
                                            {t("For full information about rewards, visit")}{" "}
                                            <Link href="/pages/referral-rules-pages" className="text-blue-600 hover:text-blue-800 underline">
                                                {t("this link")}
                                            </Link>
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => {
                                            navigator.clipboard.writeText(user.referral_code);
                                            toast.success(t("Referral ID copied to clipboard!"));
                                        }}
                                        className="mt-5 px-3 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 flex items-center gap-2 text-sm font-medium transition-colors"
                                    >
                                        <Copy size={16} />
                                        {t("Copy")}
                                    </button>
                                </div>
                            </div>
                        </div>
                        
                        {/* Footer with balances */}
                        <div className='px-4 py-3 border-t border-gray-100 bg-gray-50 space-y-2'>
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-semibold text-gray-700">{t("Accumulated Rewards")}:</span>
                                <span className="text-base font-semibold text-green-600">
                                    {user.referral_balance ? `${helpers.convertToReadable(user.referral_balance, 0)} сум` : "0 сум"}
                                </span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-semibold text-gray-700">Накопленные кешбек:</span>
                                <span className="text-base font-semibold text-green-600">
                                    {user.billz_balance ? `${helpers.convertToReadable(user.billz_balance, 0)} сум` : "0 сум"}
                                </span>
                            </div>
                        </div>
                    </div>
                )}


                <h2 className='mb-2.5 text-sm opacity-50'>{t("Account")}</h2>

                <div className='mb-2.5'>
                    <Link href='/profile-mobile/notifications' className='py-2 flex items-center justify-between text-[18px] font-medium relative'>
                        <div className="flex items-center gap-2">
                            <Bell size={18} />
                            <span>{t("Notifications")}</span>
                            {unreadCount > 0 && (
                                <span className="bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium ml-1">
                                    {unreadCount > 99 ? "99+" : unreadCount}
                                </span>
                            )}
                        </div>
                        <ChevronRight />
                    </Link>
                </div>
                <div className='mb-2.5'>
                    <Link href='/profile-mobile/edit' className='py-2 flex items-center justify-between text-[18px] font-medium'>
                        <div className="flex items-center gap-2">
                            <User size={18} />
                            <span>{t("Profile")}</span>
                        </div>
                        <ChevronRight />
                    </Link>
                </div>
            
                <div className='mb-2.5'>
                    <Link href='/profile-mobile/addresses' className='py-2 flex items-center justify-between text-[18px] font-medium'>
                        <div className="flex items-center gap-2">
                            <MapPin size={18} />
                            <span>{t("My addresses")}</span>
                        </div>
                        <ChevronRight />
                    </Link>
                </div>
                <div className='mb-2.5'>
                    <Link href='/auth?type=forgot' className='py-2 flex items-center justify-between text-[18px] font-medium'>
                        <div className="flex items-center gap-2">
                            <Lock size={18} />
                            <span>{t("Change Password")}</span>
                        </div>
                        <ChevronRight />
                    </Link>
                </div>

                {/* Referral ID Section */}
                
                <h2 className='mb-2.5 text-sm opacity-50'>{t("Orders")}</h2>

                <div className='mb-2.5'>
                    <Link href='/profile-mobile/orders' className='py-2 flex items-center justify-between text-[18px] font-medium'>
                        <div className="flex items-center gap-2">
                            <Package size={18} />
                            <span>{t("My orders")}</span>
                        </div>
                        <ChevronRight />
                    </Link>
                </div>
                <div className='mb-2.5'>
                    <Link href='/profile-mobile/wishlist' className='py-2 flex items-center justify-between text-[18px] font-medium'>
                        <div className="flex items-center gap-2">
                            <Heart size={18} />
                            <span>{t("Wishlist")}</span>
                        </div>
                        <ChevronRight />
                    </Link>
                </div>

                <h2 className='mb-2.5 text-sm opacity-50'>{t("Settings")}</h2>

                <div className='mb-2.5'>
                    <Link href='/profile-mobile/language' className='py-2 flex items-center justify-between text-[18px] font-medium'>
                        <div className="flex items-center gap-2">
                            <Globe size={18} />
                            <span>{t("Language")}</span>
                        </div>
                        <ChevronRight />
                    </Link>
                </div>
                {/* <div className='mb-2.5'>
                    <Link href='/profile-mobile/feedback' className='py-2.5 flex items-center justify-between text-[21px] font-medium'>
                        <span>{t("Feedback")}</span> <ChevronRight /> </Link>
                </div> */}
                <div className='mb-2.5'>
                    <button onClick={() => {
                        localStorage.removeItem("token");
                        window.location.href = "/";
                    }} className='py-2 flex items-center gap-[15px] justify-between text-[18px] font-medium text-[#ff385c] cursor-pointer'>
                        <LogOut className='rotate-180' /> <span>{t("Log out")}</span>
                    </button>
                </div>
            </div>

            <FooterMobile />
        </div>
    )
}

export default ProfileMobile
