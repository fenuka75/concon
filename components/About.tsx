
import React from 'react';
import { SectionTitle } from './SectionTitle';

export const About: React.FC = () => {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <SectionTitle title="Nuestra Historia" subtitle="Pasión por el mar" />
                <div className="grid md:grid-cols-2 gap-12 items-center mt-12">
                    <div className="rounded-lg overflow-hidden shadow-2xl">
                        <img src="https://picsum.photos/800/600?image=29" alt="Interior del restaurante Sabor Costeño" className="w-full h-full object-cover" />
                    </div>
                    <div className="text-lg text-gray-700 space-y-4">
                        <p>
                            En el corazón de Concón, la capital gastronómica de Chile, nace <span className="font-bold text-ocean-blue">Sabor Costeño</span>. 
                            Nuestro restaurante es un homenaje a la riqueza del Océano Pacífico y a las tradiciones culinarias de la costa chilena.
                        </p>
                        <p>
                            Nos dedicamos a ofrecer una experiencia inolvidable, seleccionando día a día los ingredientes más frescos directamente de las caletas de pescadores locales. 
                            Cada plato es una celebración de sabores auténticos, preparados con técnicas modernas que respetan y realzan la calidad de cada producto.
                        </p>
                        <p>
                            Le invitamos a disfrutar de un ambiente cálido y elegante, con una vista privilegiada al mar, donde cada detalle está pensado para su deleite.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};
