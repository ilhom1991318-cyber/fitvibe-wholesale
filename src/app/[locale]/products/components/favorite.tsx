'use client';
import React from 'react';
import FavoriteIcon from "@/assets/icons/favorite";
import FavoriteActiveIcon from "@/assets/icons/favoriteActive";
import {useSystem} from "@/context/system-context";
import get from "lodash/get";

const Favorite = ({ item }: { item: any }) => {
    const { system, setSystem } = useSystem();
    const favorites = system.favorites || [];

    const hasFavorite = favorites?.includes(item.id);

    const handleClick = () => {
        if(hasFavorite){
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
            {hasFavorite ? <FavoriteActiveIcon/> : <FavoriteIcon/>}
        </div>
    );
};

export default Favorite;
