
import React, { useState, useEffect } from 'react';
import { RESTAURANT_NAME } from '../constants';

interface HeaderProps {
    onMenuClick: () => void;
    onAboutClick: () => void;
    onReservationsClick: () => void;
    onContactClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMenuClick, onAboutClick, onReservationsClick, onContactClick }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = (
        <>
            <button onClick={() => { onAboutClick(); setIsMenuOpen(false); }} className="text-white hover:text-coral-red transition duration-300">Nosotros</button>
            <button onClick={() => { onMenuClick(); setIsMenuOpen(false); }} className="text-white hover:text-coral-red transition duration-300">Menú</button>
            <button onClick={() => { onReservationsClick(); setIsMenuOpen(false); }} className="text-white hover:text-coral-red transition duration-300">Reservas</button>
            <button onClick={() => { onContactClick(); setIsMenuOpen(false); }} className="text-white hover:text-coral-red transition duration-300">Contacto</button>
        </>
    );

    return (
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-ocean-blue/90 shadow-lg backdrop-blur-sm' : 'bg-transparent'}`}>
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <h1 className="text-2xl font-bold font-serif text-white tracking-wider">{RESTAURANT_NAME}</h1>
                <nav className="hidden md:flex space-x-8 items-center">
                    {navLinks}
                </nav>
                <div className="md:hidden">
                    <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white focus:outline-none">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path></svg>
                    </button>
                </div>
            </div>
            {isMenuOpen && (
                <div className="md:hidden bg-ocean-blue/95 pb-4">
                    <nav className="flex flex-col items-center space-y-4">
                        {navLinks}
                    </nav>
                </div>
            )}
        </header>
    );
};
