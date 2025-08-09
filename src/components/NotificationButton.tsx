"use client";

import React, { useState, useEffect } from "react";
import { Bell } from "lucide-react";
import { useUser } from "@/context/user-context";
import api from "@/lib/api/axios";
import NotificationDrawer from "./NotificationDrawer";

const NotificationButton: React.FC = () => {
  const { user } = useUser();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  const fetchUnreadCount = async () => {
    if (!user) return;
    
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
      
      const notifications = response.data.data || [];
      const unreadNotifications = notifications.filter((notif: any) => notif.is_viewed === 0);
      setUnreadCount(unreadNotifications.length);
    } catch (error) {
      console.error("Error fetching unread count:", error);
    }
  };

  useEffect(() => {
    if (user) {
      fetchUnreadCount();
      
      // Poll for new notifications every 30 seconds
      const interval = setInterval(fetchUnreadCount, 30000);
      return () => clearInterval(interval);
    }
  }, [user]);

  if (!user) {
    return null;
  }

  return (
    <>
      <button
        onClick={() => setIsDrawerOpen(true)}
        className="w-[50px] h-[49px] relative flex items-center justify-center p-2 bg-[#efefef] rounded-full cursor-pointer hover:bg-gray-200 transition-colors"
      >
        <Bell size={20} className="text-gray-700" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </button>

      <NotificationDrawer
        isOpen={isDrawerOpen}
        onClose={() => {
          setIsDrawerOpen(false);
          fetchUnreadCount(); // Refresh count when drawer closes
        }}
      />
    </>
  );
};

export default NotificationButton;