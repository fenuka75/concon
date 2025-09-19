
import React from 'react';

interface SectionTitleProps {
    title: string;
    subtitle: string;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({ title, subtitle }) => {
    return (
        <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-black font-serif text-ocean-blue">{title}</h2>
            <p className="text-lg text-coral-red mt-2">{subtitle}</p>
        </div>
    );
};
