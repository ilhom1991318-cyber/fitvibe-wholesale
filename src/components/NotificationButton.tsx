"use client";

import React, { useState } from "react";
import { Bell } from "lucide-react";
import { useUser } from "@/context/user-context";
import NotificationDrawer from "./NotificationDrawer";
import { useNotificationCount } from "@/hooks/useNotificationCount";

const NotificationButton: React.FC = () => {
  const { user } = useUser();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const { unreadCount, refreshCount } = useNotificationCount();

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
          refreshCount(); // Refresh count when drawer closes
        }}
      />
    </>
  );
};

export default NotificationButton;