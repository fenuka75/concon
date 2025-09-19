
export enum MenuCategory {
    ENTRADAS = "Entradas",
    PLATOS_PRINCIPALES = "Platos Principales",
    POSTRES = "Postres",
    BEBESTIBLES = "Bebestibles",
}

export interface MenuItem {
    name: string;
    description: string;
    price: number;
    category: MenuCategory;
}
