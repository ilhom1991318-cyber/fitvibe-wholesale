"use client";

import { useState, useEffect } from "react";
import { useUser } from "@/context/user-context";
import api from "@/lib/api/axios";

export const useNotificationCount = () => {
  const { user } = useUser();
  const [unreadCount, setUnreadCount] = useState(0);

  const fetchUnreadCount = async () => {
    if (!user) {
      setUnreadCount(0);
      return;
    }
    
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
      setUnreadCount(0);
    }
  };

  useEffect(() => {
    if (user) {
      fetchUnreadCount();
      
      // Poll for new notifications every 30 seconds
      const interval = setInterval(fetchUnreadCount, 30000);
      return () => clearInterval(interval);
    } else {
      setUnreadCount(0);
    }
  }, [user]);

  return { unreadCount, refreshCount: fetchUnreadCount };
};