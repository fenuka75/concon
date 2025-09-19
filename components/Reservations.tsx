
import React, { useState } from 'react';
import { SectionTitle } from './SectionTitle';

export const Reservations: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        guests: '',
        date: '',
        time: '',
        email: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        alert(`¡Gracias ${formData.name}! Su solicitud de reserva para ${formData.guests} personas el ${formData.date} a las ${formData.time} ha sido enviada. Le contactaremos a ${formData.email} para confirmar.`);
        setFormData({ name: '', guests: '', date: '', time: '', email: '' });
    };
    
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <SectionTitle title="Reserve su Mesa" subtitle="Una experiencia inolvidable le espera" />
                <div className="max-w-2xl mx-auto mt-12 bg-sand-beige p-8 rounded-lg shadow-xl">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-deep-sea">Nombre Completo</label>
                            <input type="text" name="name" id="name" required value={formData.name} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-coral-red focus:border-coral-red" />
                        </div>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="guests" className="block text-sm font-medium text-deep-sea">Nº de Personas</label>
                                <input type="number" name="guests" id="guests" min="1" max="12" required value={formData.guests} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-coral-red focus:border-coral-red" />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-deep-sea">Email de Contacto</label>
                                <input type="email" name="email" id="email" required value={formData.email} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-coral-red focus:border-coral-red" />
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="date" className="block text-sm font-medium text-deep-sea">Fecha</label>
                                <input type="date" name="date" id="date" required value={formData.date} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-coral-red focus:border-coral-red" />
                            </div>
                            <div>
                                <label htmlFor="time" className="block text-sm font-medium text-deep-sea">Hora</label>
                                <input type="time" name="time" id="time" required value={formData.time} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-coral-red focus:border-coral-red" />
                            </div>
                        </div>
                        <div>
                            <button type="submit" className="w-full bg-coral-red text-white font-bold py-3 px-6 rounded-md hover:bg-ocean-blue transition-all duration-300 transform hover:scale-105">
                                Solicitar Reserva
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
};
