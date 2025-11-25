"use client";

import { useState } from "react";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { Select } from "@/shared/ui/select";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/shared/ui/card";
import { GROWTH_STAGES, HEALTH_STATUSES } from "@/entities/crop";

export function LogCropGrowthForm() {
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setIsLoading(false);
        alert("Crop growth data logged!");
    };

    return (
        <Card className="w-full max-w-2xl">
            <CardHeader>
                <CardTitle>Log Crop Growth</CardTitle>
                <CardDescription>
                    Record the current status and health of your crops.
                </CardDescription>
            </CardHeader>
            <form onSubmit={handleSubmit}>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="cropName">Crop Name</Label>
                            <Input id="cropName" placeholder="e.g. Tomato" required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="variety">Variety</Label>
                            <Input id="variety" placeholder="e.g. Roma" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="stage">Growth Stage</Label>
                            <Select id="stage" required>
                                <option value="">Select stage...</option>
                                {GROWTH_STAGES.map((stage) => (
                                    <option key={stage} value={stage}>
                                        {stage}
                                    </option>
                                ))}
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="health">Health Status</Label>
                            <Select id="health" required>
                                <option value="">Select status...</option>
                                {HEALTH_STATUSES.map((status) => (
                                    <option key={status} value={status}>
                                        {status}
                                    </option>
                                ))}
                            </Select>
                        </div>
                        <div className="space-y-2 md:col-span-2">
                            <Label htmlFor="notes">Notes / Observations</Label>
                            <Input id="notes" placeholder="Any pests or issues observed?" />
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="flex justify-end">
                    <Button type="submit" disabled={isLoading}>
                        {isLoading ? "Saving..." : "Log Record"}
                    </Button>
                </CardFooter>
            </form>
        </Card>
    );
}
