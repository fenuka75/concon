
import React from 'react';
import { RESTAURANT_NAME } from '../constants';

interface HeroProps {
    onButtonClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onButtonClick }) => {
    return (
        <section className="h-screen bg-cover bg-center flex items-center justify-center relative" style={{ backgroundImage: "url('https://picsum.photos/1920/1080?image=1060')" }}>
            <div className="absolute inset-0 bg-black bg-opacity-50"></div>
            <div className="text-center z-10 text-white px-4">
                <h1 className="text-6xl md:text-8xl font-black font-serif mb-4 animate-fade-in-down">{RESTAURANT_NAME}</h1>
                <p className="text-xl md:text-2xl mb-8 animate-fade-in-up">El Sabor del Pacífico en tu Mesa</p>
                <button 
                    onClick={onButtonClick}
                    className="bg-coral-red text-white font-bold py-3 px-8 rounded-full hover:bg-white hover:text-coral-red transition-all duration-300 transform hover:scale-105"
                >
                    Ver Menú
                </button>
            </div>
        </section>
    );
};
