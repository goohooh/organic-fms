"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { CloudSun, Droplets, Sprout, AlertTriangle } from "lucide-react";
import { useTranslations } from "next-intl";

export function DashboardOverview() {
    const t = useTranslations('Dashboard');

    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card className="bg-gradient-to-br from-blue-50 to-white dark:from-blue-950 dark:to-card border-blue-100/50">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-blue-600 dark:text-blue-400">{t('weather')}</CardTitle>
                    <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-full">
                        <CloudSun className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold text-slate-800 dark:text-slate-100">24°C</div>
                    <p className="text-xs text-muted-foreground mt-1">Partly Cloudy</p>
                </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-emerald-50 to-white dark:from-emerald-950 dark:to-card border-emerald-100/50">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-emerald-600 dark:text-emerald-400">{t('soilMoisture')}</CardTitle>
                    <div className="p-2 bg-emerald-100 dark:bg-emerald-900 rounded-full">
                        <Droplets className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold text-slate-800 dark:text-slate-100">62%</div>
                    <p className="text-xs text-emerald-600 font-medium mt-1 flex items-center gap-1">
                        +2% from yesterday
                    </p>
                </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-amber-50 to-white dark:from-amber-950 dark:to-card border-amber-100/50">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-amber-600 dark:text-amber-400">{t('activeCrops')}</CardTitle>
                    <div className="p-2 bg-amber-100 dark:bg-amber-900 rounded-full">
                        <Sprout className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold text-slate-800 dark:text-slate-100">12</div>
                    <p className="text-xs text-muted-foreground mt-1">3 ready for harvest</p>
                </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-red-50 to-white dark:from-red-950 dark:to-card border-red-100/50">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-red-600 dark:text-red-400">{t('alerts')}</CardTitle>
                    <div className="p-2 bg-red-100 dark:bg-red-900 rounded-full">
                        <AlertTriangle className="h-4 w-4 text-red-600 dark:text-red-400" />
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold text-red-600 dark:text-red-400">2</div>
                    <p className="text-xs text-muted-foreground mt-1">Pest warning in North Field</p>
                </CardContent>
            </Card>
        </div>
    );
}
