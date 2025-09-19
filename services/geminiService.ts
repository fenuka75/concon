
import { GoogleGenAI, Type } from "@google/genai";
import { GEMINI_MENU_PROMPT } from '../constants';
import { type MenuItem, MenuCategory } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const menuSchema = {
    type: Type.ARRAY,
    items: {
        type: Type.OBJECT,
        properties: {
            name: {
                type: Type.STRING,
                description: 'Nombre del plato',
            },
            description: {
                type: Type.STRING,
                description: 'Descripción del plato',
            },
            price: {
                type: Type.NUMBER,
                description: 'Precio del plato en CLP',
            },
            category: {
                type: Type.STRING,
                enum: Object.values(MenuCategory),
                description: 'Categoría del plato',
            },
        },
        required: ["name", "description", "price", "category"],
    },
};

export const generateMenu = async (): Promise<MenuItem[]> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: GEMINI_MENU_PROMPT,
            config: {
                responseMimeType: "application/json",
                responseSchema: menuSchema,
            },
        });

        const jsonText = response.text.trim();
        const menuData = JSON.parse(jsonText);

        // Basic validation to ensure we got an array
        if (Array.isArray(menuData)) {
            return menuData as MenuItem[];
        } else {
            console.error("Parsed Gemini response is not an array:", menuData);
            throw new Error("Invalid menu format received from AI.");
        }

    } catch (error) {
        console.error("Error generating menu with Gemini:", error);
        throw new Error("Failed to fetch menu from Gemini API.");
    }
};
