
import React from 'react';
import { type MenuItem as MenuItemType, MenuCategory } from '../types';
import { MenuItem } from './MenuItem';
import { SectionTitle } from './SectionTitle';
import { Spinner } from './Spinner';

interface MenuProps {
    categorizedMenu: Record<MenuCategory, MenuItemType[]>;
    categoryOrder: MenuCategory[];
    isLoading: boolean;
    error: string | null;
}

export const Menu: React.FC<MenuProps> = ({ categorizedMenu, categoryOrder, isLoading, error }) => {
    return (
        <section className="py-20 bg-sand-beige">
            <div className="container mx-auto px-6">
                <SectionTitle title="Nuestro Menú" subtitle="Delicias del Mar" />
                
                {isLoading && (
                    <div className="flex justify-center mt-12">
                        <Spinner />
                    </div>
                )}

                {error && (
                    <div className="text-center mt-12 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
                        <strong className="font-bold">¡Oops! </strong>
                        <span className="block sm:inline">{error}</span>
                    </div>
                )}

                {!isLoading && !error && (
                    <div className="mt-12 space-y-16">
                        {categoryOrder.map(category => (
                            categorizedMenu[category] && categorizedMenu[category].length > 0 && (
                                <div key={category}>
                                    <h3 className="text-3xl font-serif font-bold text-center text-ocean-blue mb-8 border-b-2 border-coral-red pb-2 inline-block mx-auto max-w-md w-full">{category}</h3>
                                    <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
                                        {categorizedMenu[category].map((item, index) => (
                                            <MenuItem key={`${category}-${index}`} item={item} />
                                        ))}
                                    </div>
                                </div>
                            )
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};
