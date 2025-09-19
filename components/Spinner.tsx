
import React from 'react';

export const Spinner: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center space-y-2">
            <div className="w-16 h-16 border-4 border-coral-red border-t-transparent rounded-full animate-spin"></div>
            <p className="text-ocean-blue font-semibold">Cargando nuestro menú...</p>
        </div>
    );
};
