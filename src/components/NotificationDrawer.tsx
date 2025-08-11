"use client";

import React, { useEffect, useState } from "react";
import { X, Bell, Clock, CheckCircle, Check } from "lucide-react";
import { useUser } from "@/context/user-context";
import api from "@/lib/api/axios";
import { useTranslations, useLocale } from "next-intl";
import { useRouter } from "@/i18n/navigation";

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

interface NotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const NotificationDrawer: React.FC<NotificationDrawerProps> = ({
  isOpen,
  onClose,
}) => {
  const { user } = useUser();
  const t = useTranslations("");
  const locale = useLocale();
  const router = useRouter();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(false);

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
    } catch (error) {
      console.error("Error marking notification as viewed:", error);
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
      onClose(); // Close the drawer after navigation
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
    } catch (error) {
      console.error("Error marking all notifications as read:", error);
    }
  };

  useEffect(() => {
    if (isOpen && user) {
      fetchNotifications();
    }
  }, [isOpen, user]);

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

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-50"
          style={{ backgroundColor: 'rgba(0,0,0,0.3)' }}
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-96 bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-50 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="border-b border-gray-200">
          <div className="flex items-center justify-between p-4">
            <h2 className="text-lg font-semibold text-gray-900">{t("Notifications")}</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X size={20} className="text-gray-500" />
            </button>
          </div>
          
          {/* Mark All as Read Button */}
          {notifications.some(notif => notif.is_viewed === 0) && (
            <div className="px-4 pb-3">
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
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto max-h-[calc(100vh-120px)]">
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
            <div className="divide-y divide-gray-100">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`p-4 hover:bg-gray-50 cursor-pointer transition-colors ${
                    notification.is_viewed === 0 ? "border-l-4 border-l-blue-500" : ""
                  }`}
                  onClick={() => handleNotificationClick(notification)}
                >
                  <div className="flex items-start gap-3">
                    {/* Product Image for product notifications */}
                    {notification.alias === 'product_notify' && notification.modelable?.file?.thumbnails?.small?.src ? (
                      <div className="flex-shrink-0">
                        <img 
                          src={notification.modelable.file.thumbnails.small.src} 
                          alt={notification.modelable.translate.name}
                          className="w-12 h-12 rounded-lg object-cover"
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
                        <h4 className={`text-sm font-medium truncate ${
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
                          {notification.modelable.translate.name}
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
    </>
  );
};

export default NotificationDrawer;
