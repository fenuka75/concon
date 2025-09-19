
import React, { useState, useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Menu } from './components/Menu';
import { Reservations } from './components/Reservations';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { type MenuItem as MenuItemType, MenuCategory } from './types';
import { generateMenu } from './services/geminiService';

const App: React.FC = () => {
    const [menuItems, setMenuItems] = useState<MenuItemType[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const menuRef = useRef<HTMLDivElement>(null);
    const aboutRef = useRef<HTMLDivElement>(null);
    const reservationsRef = useRef<HTMLDivElement>(null);
    const contactRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const fetchMenu = async () => {
            try {
                setIsLoading(true);
                setError(null);
                const items = await generateMenu();
                // A little type safety check
                if (Array.isArray(items)) {
                    setMenuItems(items);
                } else {
                     throw new Error("AI response was not in the expected format.");
                }
            } catch (err) {
                console.error(err);
                setError('No pudimos cargar el menú en este momento. Por favor, intente más tarde.');
            } finally {
                setIsLoading(false);
            }
        };

        fetchMenu();
    }, []);

    const scrollToRef = (ref: React.RefObject<HTMLDivElement>) => {
        ref.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const categorizedMenu = menuItems.reduce((acc, item) => {
        const category = item.category;
        if (!acc[category]) {
            acc[category] = [];
        }
        acc[category].push(item);
        return acc;
    }, {} as Record<MenuCategory, MenuItemType[]>);

    const categoryOrder: MenuCategory[] = [
        MenuCategory.ENTRADAS,
        MenuCategory.PLATOS_PRINCIPALES,
        MenuCategory.POSTRES,
        MenuCategory.BEBESTIBLES,
    ];

    return (
        <div className="bg-sand-beige text-deep-sea font-sans">
            <Header
                onMenuClick={() => scrollToRef(menuRef)}
                onAboutClick={() => scrollToRef(aboutRef)}
                onReservationsClick={() => scrollToRef(reservationsRef)}
                onContactClick={() => scrollToRef(contactRef)}
            />
            <main>
                <Hero onButtonClick={() => scrollToRef(menuRef)} />
                <div ref={aboutRef}>
                    <About />
                </div>
                <div ref={menuRef}>
                    <Menu
                        categorizedMenu={categorizedMenu}
                        categoryOrder={categoryOrder}
                        isLoading={isLoading}
                        error={error}
                    />
                </div>
                <div ref={reservationsRef}>
                    <Reservations />
                </div>
                <div ref={contactRef}>
                    <Contact />
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default App;
