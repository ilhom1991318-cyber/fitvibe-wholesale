"use client"
import FooterMobile from '@/components/footer/footer-mobile'
import { useUser } from '@/context/user-context'
import { Link } from '@/i18n/navigation'
import { get } from 'lodash'
import { ChevronRight, LogOut } from 'lucide-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import React from 'react'

const ProfileMobile = () => {
    const { user } = useUser()
    console.log(user);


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
                    <Link href='/profile-mobile/edit' className='py-2 flex items-center justify-between text-[18px] font-medium'>
                        <span>{t("Profile")}</span> <ChevronRight /> </Link>
                </div>
                <div className='mb-2.5'>
                    <Link href='/profile-mobile/addresses' className='py-2 flex items-center justify-between text-[18px] font-medium'>
                        <span>{t("My addresses")}</span> <ChevronRight /> </Link>
                </div>
                <div className='mb-2.5'>
                    <Link href='/auth?type=forgot' className='py-2 flex items-center justify-between text-[18px] font-medium'>
                        <span>{t("Change Password")}</span> <ChevronRight /> </Link>
                </div>

                <h2 className='mb-2.5 text-sm opacity-50'>{t("Orders")}</h2>

                <div className='mb-2.5'>
                    <Link href='/profile-mobile/orders' className='py-2 flex items-center justify-between text-[18px] font-medium'>
                        <span>{t("My orders")}</span> <ChevronRight /> </Link>
                </div>
                <div className='mb-2.5'>
                    <Link href='/profile-mobile/wishlist' className='py-2 flex items-center justify-between text-[18px] font-medium'>
                        <span>{t("Wishlist")}</span> <ChevronRight /> </Link>
                </div>

                <h2 className='mb-2.5 text-sm opacity-50'>{t("Settings")}</h2>

                <div className='mb-2.5'>
                    <Link href='/profile-mobile/language' className='py-2 flex items-center justify-between text-[18px] font-medium'>
                        <span>{t("Language")}</span> <ChevronRight /> </Link>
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
