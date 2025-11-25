export interface FarmEnvironment {
    id: string;
    soilType: string;
    phLevel: number;
    organicMatter: number; // percentage
    location: string;
    climateZone: string;
    lastUpdated: Date;
}

export const SOIL_TYPES = [
    "Sandy",
    "Clay",
    "Silt",
    "Peat",
    "Chalk",
    "Loam",
];

export const CLIMATE_ZONES = [
    "Tropical",
    "Dry",
    "Temperate",
    "Continental",
    "Polar",
];
