"use client";

import { useUser } from "@/context/user-context";
import { getWithoutPagination } from "@/lib/api/api";
import { User } from "@/types/user";
import { useEffect } from "react";

export default function UserInitializer() {
  const { setUser } = useUser();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    getWithoutPagination<{ success: User }>(
      "/profile/auth/get-me?include=file,addresses",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )
      .then((data) => {
        setUser(data.success); // Save user + token to context
      })
      .catch(() => {
        localStorage.removeItem("token");
      });
  }, []);

  return null; // no UI
}
