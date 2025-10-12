"use client"
import FooterMobile from '@/components/footer/footer-mobile'
import { useUser } from '@/context/user-context'
import { Link } from '@/i18n/navigation'
import { get } from 'lodash'
import { ChevronRight, LogOut, Bell, User, MapPin, Lock, Package, Heart, Globe } from 'lucide-react'
import { useNotificationCount } from '@/hooks/useNotificationCount'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import React from 'react'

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
