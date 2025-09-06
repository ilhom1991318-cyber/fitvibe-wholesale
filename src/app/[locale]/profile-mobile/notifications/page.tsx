"use client";

import React, { useEffect, useState } from "react";
import { ArrowLeft, Bell, Clock, Check } from "lucide-react";
import { useRouter } from "@/i18n/navigation";
import { useTranslations, useLocale } from "next-intl";
import { useUser } from "@/context/user-context";
import api from "@/lib/api/axios";
import { useNotificationCount } from "@/hooks/useNotificationCount";
import get from "lodash/get";
import FooterMobile from "@/components/footer/footer-mobile";

interface Notification {
  id: number;
  headings: {
    uz: string;
    ru: string;
    en: string;
  };
  contents: {
    uz: string;
    ru: string;
    en: string;
  };
  type: string;
  alias?: string;
  modelable?: {
    id: number;
    slug: string;
    translate: {
      name: string;
    };
    file: {
      path: string;
      thumbnails: {
        small: {
          src: string;
        };
      };
    };
  };
  read_at: string | null;
  is_viewed: number;
  created_at: string;
}

const NotificationsMobilePage = () => {
  const router = useRouter();
  const t = useTranslations("");
  const locale = useLocale();
  const { user } = useUser();
  const { refreshCount } = useNotificationCount();

  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchNotifications = async () => {
    if (!user) return;

    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const response = await api.get("/profile/notifications", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        params: {
          sort: "-id"
        }
      });
      setNotifications(response.data.data || []);
    } catch (error) {
      console.error("Error fetching notifications:", error);
    } finally {
      setLoading(false);
    }
  };

  const markAsViewed = async (notificationId: number) => {
    try {
      const token = localStorage.getItem("token");
      await api.post(`/profile/notifications/viewed/${notificationId}`, {}, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // Update local state
      setNotifications(prev =>
        prev.map(notif =>
          notif.id === notificationId
            ? { ...notif, read_at: new Date().toISOString(), is_viewed: 1 }
            : notif
        )
      );

      // Refresh count in other components
      refreshCount();
    } catch (error) {
      console.error("Error marking notification as viewed:", error);
    }
  };

  const markAllAsRead = async () => {
    try {
      const token = localStorage.getItem("token");
      await api.post("/profile/notifications/viewed/all", {}, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // Update local state - mark all as viewed
      setNotifications(prev =>
        prev.map(notif => ({
          ...notif,
          read_at: notif.read_at || new Date().toISOString(),
          is_viewed: 1
        }))
      );

      // Refresh count in other components
      refreshCount();
    } catch (error) {
      console.error("Error marking all notifications as read:", error);
    }
  };

  const handleNotificationClick = async (notification: Notification) => {
    // Mark as viewed if not already viewed
    if (notification.is_viewed === 0) {
      await markAsViewed(notification.id);
    }

    // Navigate to product if it's a product notification
    if (notification.alias === 'product_notify' && notification.modelable) {
      router.push(`/products/detail/${notification.modelable.slug}`);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor(diff / (1000 * 60));

    if (days > 0) return t("days ago", { days });
    if (hours > 0) return t("hours ago", { hours });
    if (minutes > 0) return t("minutes ago", { minutes });
    return t("Just now");
  };

  useEffect(() => {
    if (user) {
      fetchNotifications();
    }
  }, [user]);

  return (
    <div className="bg-gray-50">
      <FooterMobile />
      {/* Header */}
      <div className="sticky top-0 w-full z-10 flex gap-6 items-center p-[13px_16px] bg-primary">
        <ArrowLeft size={24} color="white" onClick={() => router.back()} className="cursor-pointer" />
        <h2 className="text-base font-bold text-white">{t("Notifications")}</h2>
      </div>

      <div className="container !py-4">
        {/* Mark All as Read Button */}
        {notifications.some(notif => notif.is_viewed === 0) && (
          <div className="mb-4">
                          <button
                onClick={markAllAsRead}
                className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-800 transition-colors cursor-pointer"
              >
                <div className="flex">
                  <Check size={14} className="text-blue-600" />
                  <Check size={14} className="text-blue-600 -ml-1" />
                </div>
                {t("Mark all as read")}
              </button>
          </div>
        )}

        {/* Content */}
        {loading ? (
          <div className="flex items-center justify-center p-8">
            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-8 text-center">
            <Bell size={48} className="text-gray-300 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {t("No notifications")}
            </h3>
            <p className="text-gray-500">
              {t("New notifications will appear here")}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={`bg-white rounded-lg p-4 shadow-sm cursor-pointer transition-colors ${
                  notification.is_viewed === 0 ? "border-l-4 border-blue-500" : ""
                }`}
                onClick={() => handleNotificationClick(notification)}
              >
                <div className="flex items-start gap-3">
                  {/* Product Image for product notifications */}
                  {notification.alias === 'product_notify' && notification.modelable?.file?.thumbnails?.small?.src ? (
                    <div className="flex-shrink-0">
                      <img
                        src={notification.modelable.file.thumbnails.small.src}
                        alt={get(notification.modelable, 'translate.name', "")}
                        className="w-12 h-12 rounded-lg object-contain"
                      />
                    </div>
                  ) : (
                    <div className={`p-2 rounded-full ${
                      notification.is_viewed === 0 ? "bg-blue-100" : "bg-gray-100"
                    }`}>
                      <Bell size={16} className={
                        notification.is_viewed === 0 ? "text-blue-600" : "text-gray-500"
                      } />
                    </div>
                  )}

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className={`text-sm font-medium ${
                        notification.is_viewed === 0 ? "text-gray-900" : "text-gray-700"
                      }`}>
                        {notification.headings[locale as keyof typeof notification.headings]}
                      </h4>
                      {notification.is_viewed === 0 && (
                        <div className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0 ml-2" />
                      )}
                    </div>

                    {/* Product name for product notifications */}
                    {notification.alias === 'product_notify' && notification.modelable && (
                      <p className="text-sm font-medium text-blue-600 mb-1">
                        {get(notification.modelable, 'translate.name', "")}
                      </p>
                    )}

                    <p className="text-sm text-gray-600 mb-2">
                      {notification.contents[locale as keyof typeof notification.contents]}
                    </p>

                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <Clock size={12} />
                      {formatDate(notification.created_at)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationsMobilePage;
