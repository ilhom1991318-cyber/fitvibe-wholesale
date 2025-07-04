'use client';
import {UserRoundPen, LockKeyhole, Heart, LogOut} from "lucide-react";
import Link from "next/link";
import PassportIcon from "@/assets/icons/passport";
import {useTranslations} from "next-intl";

export default function ProfileLayout({children,}: Readonly<{ children: React.ReactNode; }>) {
    const t = useTranslations("");

    const menuItems = [
        {
            id: "",
            label: t("Edit Profile"),
            icon: UserRoundPen,
            section: "Account",
        },
        {
            id: "change-password",
            label: t("Change Password"),
            icon: LockKeyhole,
            section: "Account",
            isActive: true,
        },
        {
            id: "my-orders",
            label: t("My orders"),
            icon: PassportIcon,
            section: "Orders",
        },
        // {
        //     id: "wishlist",
        //     label: "Wishlist",
        //     icon: Heart,
        //     section: "Orders",
        // },
        {
            id: "logout",
            label: t("Log out"),
            icon: LogOut,
            section: "Action",
        },
    ];

    return (
        <div className="min-h-screen pt-7.5 bg-white">
            <div className="container">
                <h1 className="mb-7.5 text-[32px] font-bold leading-8">{t("My profile")}</h1>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
                    {/* Left Sidebar */}
                    <div className="lg:col-span-1">
                        <nav className="space-y-8">
                            {/* Account Section */}
                            <div>
                                <h3 className="mb-5 text-[21px] leading-normal text-[#111] font-bold">
                                    {t("Account")}
                                </h3>
                                <div className="space-y-2">
                                    {menuItems
                                        .filter((item) => item.section === "Account")
                                        .map((item) => {
                                            const Icon = item.icon;
                                            return (
                                                <Link
                                                    key={item.id}
                                                    href={`/profile/${item.id}`}
                                                    className={`flex items-center space-x-2.5 w-full text-left py-[5px] px-2.5 rounded-md transition-colors text-[#111111] hover:text-[#FF385C] hover:bg-[#f7f8f7]`}
                                                >
                                                    <Icon className="w-6 h-6"/>
                                                    <span className="font-medium text-[18px] leading-[18px]">
                            {item.label}
                          </span>
                                                </Link>
                                            );
                                        })}
                                </div>
                            </div>

                            {/* Orders Section */}
                            <div>
                                <h3 className="text-lg font-medium mb-4">{t("Orders")}</h3>
                                <div className="space-y-2">
                                    {menuItems
                                        .filter((item) => item.section === "Orders")
                                        .map((item) => {
                                            const Icon = item.icon;
                                            return (
                                                <Link
                                                    key={item.id}
                                                    href={`/profile/${item.id}`}
                                                    className={`flex items-center space-x-2.5 w-full text-left py-[5px] px-2.5 rounded-md transition-colors text-[#323232] hover:text-[#FF385C] hover:bg-[#f7f8f7]`}
                                                >
                                                    <Icon className="w-6 h-6"/>
                                                    <span className="font-medium text-[18px] leading-[18px]">
                                                        {item.label}
                                                      </span>
                                                </Link>
                                            );
                                        })}
                                </div>
                            </div>

                            {/* Logout */}
                            <div className="pt-4 border-t border-gray-200">
                                <button
                                    onClick={() => {
                                        localStorage.removeItem('token');
                                        window.location.href = '/'
                                    }}
                                    className={`cursor-pointer flex items-center space-x-2.5 w-full text-left py-[5px] px-2.5 rounded-md transition-colors text-[#323232] hover:text-[#FF385C] hover:bg-[#f7f8f7]`}
                                >
                                    <LogOut className="w-5 h-5 rotate-180"/>
                                    <span className="font-normal">{t("Log out")}</span>
                                </button>
                            </div>
                        </nav>
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-3">{children}</div>
                </div>
            </div>
        </div>
    );
}
