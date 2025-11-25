export interface CropGrowthRecord {
    id: string;
    cropName: string;
    variety: string;
    plantingDate: Date;
    growthStage: GrowthStage;
    healthStatus: HealthStatus;
    notes: string;
}

export type GrowthStage =
    | "Germination"
    | "Seedling"
    | "Vegetative"
    | "Flowering"
    | "Fruiting"
    | "Maturation"
    | "Harvest";

export type HealthStatus = "Healthy" | "Pest Issue" | "Disease" | "Nutrient Deficiency";

export const GROWTH_STAGES: GrowthStage[] = [
    "Germination",
    "Seedling",
    "Vegetative",
    "Flowering",
    "Fruiting",
    "Maturation",
    "Harvest",
];

export const HEALTH_STATUSES: HealthStatus[] = [
    "Healthy",
    "Pest Issue",
    "Disease",
    "Nutrient Deficiency",
];
