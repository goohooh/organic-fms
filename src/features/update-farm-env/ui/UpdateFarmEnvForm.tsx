"use client";

import { useState } from "react";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { Select } from "@/shared/ui/select";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/shared/ui/card";
import { SOIL_TYPES, CLIMATE_ZONES } from "@/entities/farm";

export function UpdateFarmEnvForm() {
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setIsLoading(false);
        alert("Farm environment data saved!");
    };

    return (
        <Card className="w-full max-w-2xl">
            <CardHeader>
                <CardTitle>Farm Environment</CardTitle>
                <CardDescription>
                    Update your soil composition and climate data to get better recommendations.
                </CardDescription>
            </CardHeader>
            <form onSubmit={handleSubmit}>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="location">Location / Field Name</Label>
                            <Input id="location" placeholder="e.g. North Field" required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="climate">Climate Zone</Label>
                            <Select id="climate" required>
                                <option value="">Select zone...</option>
                                {CLIMATE_ZONES.map((zone) => (
                                    <option key={zone} value={zone}>
                                        {zone}
                                    </option>
                                ))}
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="soilType">Soil Type</Label>
                            <Select id="soilType" required>
                                <option value="">Select soil type...</option>
                                {SOIL_TYPES.map((type) => (
                                    <option key={type} value={type}>
                                        {type}
                                    </option>
                                ))}
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="ph">pH Level</Label>
                            <Input id="ph" type="number" step="0.1" min="0" max="14" placeholder="7.0" required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="organicMatter">Organic Matter (%)</Label>
                            <Input id="organicMatter" type="number" step="0.1" min="0" max="100" placeholder="5.0" required />
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="flex justify-end">
                    <Button type="submit" disabled={isLoading}>
                        {isLoading ? "Saving..." : "Save Changes"}
                    </Button>
                </CardFooter>
            </form>
        </Card>
    );
}
