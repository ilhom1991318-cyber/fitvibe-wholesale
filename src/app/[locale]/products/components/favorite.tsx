'use client';
import React, { useState } from 'react';
import FavoriteIcon from "@/assets/icons/favorite";
import FavoriteActiveIcon from "@/assets/icons/favoriteActive";
import {useSystem} from "@/context/system-context";
import get from "lodash/get";
import { useEffect } from "react";

const Favorite = ({ item }: { item: any }) => {
    const { system, setSystem } = useSystem();
    const favorites = system.favorites || [];
    const [isFavorite, setIsFavorite] = useState(false);

    // localStorage-ga favorites-ni yozish
    useEffect(() => {
        if (favorites) {
            localStorage.setItem("favorites", JSON.stringify(favorites));
        }
        setIsFavorite(favorites?.some(favId => String(favId) === String(item.id)));
    }, [favorites]);

    const handleClick = () => {
        if(isFavorite){
            const filtered = favorites.filter(i => i !== get(item, "id"));
            setSystem(prev => {
                return{     
                    ...prev,
                    favorites: filtered
                }
            })
        }else{
            const filtered = [...favorites, item.id];
            setSystem(prev => {
                return{
                    ...prev,
                    favorites: filtered
                }
            })
        }
    }

    return (
        <div className='favorite-button' onClick={handleClick}>
            {isFavorite ? <FavoriteActiveIcon/> : <FavoriteIcon/>}
        </div>
    );
};

export default Favorite;
