"use client";

import {useUser} from "@/context/user-context";
import {getWithoutPagination} from "@/lib/api/api";
import {User} from "@/types/user";
import {useEffect} from "react";
import {useSystem} from "@/context/system-context";

type CartItem = {
    product_id: number;
    quantity: number;
};

export default function UserInitializer() {
    const {setUser, user} = useUser();
    const {setSystem} = useSystem();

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

    useEffect(() => {
        const token = localStorage.getItem("token");
        if(user){
            getWithoutPagination(
                "/profile/cart?include=product.productFiles.file,product.categories,product.promotionGroup,product.file,product.translate",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            )
                .then((data: CartItem[]) => {
                    setSystem(prev => {
                        return{
                            ...prev,
                            cart: data
                        }
                    })
                })
                .catch(() => {
                });

            getWithoutPagination(
                "/profile/addresses",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            )
                .then((data) => {
                    setSystem(prev => {
                        return{
                            ...prev,
                            addresses: data.data
                        }
                    })
                })
                .catch(() => {
                });
        }
    }, [user])

    return null; // no UI
}
