export interface ExpenseRecord {
    id: string;
    date: Date;
    category: ExpenseCategory;
    description: string;
    amount: number;
    cropId?: string; // Optional link to specific crop
}

export type ExpenseCategory =
    | "Seeds"
    | "Fertilizer"
    | "Labor"
    | "Equipment"
    | "Utilities"
    | "Other";

export const EXPENSE_CATEGORIES: ExpenseCategory[] = [
    "Seeds",
    "Fertilizer",
    "Labor",
    "Equipment",
    "Utilities",
    "Other",
];
