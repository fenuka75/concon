
import React from 'react';
import { type MenuItem as MenuItemType } from '../types';

interface MenuItemProps {
    item: MenuItemType;
}

export const MenuItem: React.FC<MenuItemProps> = ({ item }) => {
    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(price);
    };

    return (
        <div className="flex flex-col py-4 border-b border-sea-foam/50">
            <div className="flex justify-between items-baseline">
                <h4 className="text-xl font-bold text-deep-sea">{item.name}</h4>
                <p className="text-xl font-semibold text-ocean-blue">{formatPrice(item.price)}</p>
            </div>
            <p className="text-gray-600 mt-1">{item.description}</p>
        </div>
    );
};
