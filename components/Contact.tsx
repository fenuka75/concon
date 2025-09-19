
import React from 'react';
import { SectionTitle } from './SectionTitle';

export const Contact: React.FC = () => {
    return (
        <section className="py-20 bg-sand-beige">
            <div className="container mx-auto px-6">
                <SectionTitle title="Contáctenos" subtitle="Estamos para servirle" />
                <div className="grid md:grid-cols-2 gap-12 mt-12">
                    <div className="space-y-6 text-lg text-gray-700">
                        <div>
                            <h3 className="text-2xl font-bold text-ocean-blue mb-2">Dirección</h3>
                            <p>Av. Borgoño 21345, Concón, Valparaíso, Chile</p>
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-ocean-blue mb-2">Teléfono</h3>
                            <p>+56 32 281 1234</p>
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-ocean-blue mb-2">Horario de Atención</h3>
                            <p><strong>Lunes a Jueves:</strong> 12:00 - 23:00</p>
                            <p><strong>Viernes y Sábado:</strong> 12:00 - 00:00</p>
                            <p><strong>Domingo:</strong> 12:00 - 18:00</p>
                        </div>
                    </div>
                    <div className="rounded-lg overflow-hidden shadow-2xl">
                         <img src="https://picsum.photos/800/600?image=53" alt="Mapa de ubicación del restaurante" className="w-full h-full object-cover" />
                    </div>
                </div>
            </div>
        </section>
    );
};
