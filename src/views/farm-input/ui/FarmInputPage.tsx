"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/ui/tabs";
import { UpdateFarmEnvForm } from "@/features/update-farm-env";
import { LogCropGrowthForm } from "@/features/log-crop-growth";
import { Sprout, ThermometerSun } from "lucide-react";
import { useTranslations } from "next-intl";

export function FarmInputPage() {
    const t = useTranslations('FarmInput');

    return (
        <div className="flex flex-col gap-8 max-w-5xl mx-auto">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight text-foreground">{t('title')}</h1>
                <p className="text-muted-foreground text-lg">
                    {t('description')}
                </p>
            </div>

            <Tabs defaultValue="environment" className="w-full">
                <div className="flex justify-center mb-8">
                    <TabsList className="grid w-full max-w-md grid-cols-2">
                        <TabsTrigger value="environment" className="flex items-center gap-2">
                            <ThermometerSun className="h-4 w-4" />
                            {t('tabs.environment')}
                        </TabsTrigger>
                        <TabsTrigger value="growth" className="flex items-center gap-2">
                            <Sprout className="h-4 w-4" />
                            {t('tabs.growth')}
                        </TabsTrigger>
                    </TabsList>
                </div>

                <TabsContent value="environment" className="animate-in fade-in-50 slide-in-from-bottom-4 duration-500">
                    <div className="grid gap-6 lg:grid-cols-12">
                        <div className="lg:col-span-7">
                            <UpdateFarmEnvForm />
                        </div>
                        <div className="lg:col-span-5 flex flex-col justify-center p-6 rounded-3xl bg-emerald-50/50 dark:bg-emerald-900/10 border border-emerald-100/50 dark:border-emerald-800/30">
                            <h3 className="text-lg font-semibold text-emerald-800 dark:text-emerald-200 mb-2">Why track environment?</h3>
                            <p className="text-emerald-700/80 dark:text-emerald-300/80 leading-relaxed">
                                Consistent monitoring of soil pH and organic matter is crucial for regenerative farming.
                                It helps in making informed decisions about crop rotation and natural fertilization.
                            </p>
                        </div>
                    </div>
                </TabsContent>

                <TabsContent value="growth" className="animate-in fade-in-50 slide-in-from-bottom-4 duration-500">
                    <div className="grid gap-6 lg:grid-cols-12">
                        <div className="lg:col-span-7">
                            <LogCropGrowthForm />
                        </div>
                        <div className="lg:col-span-5 flex flex-col justify-center p-6 rounded-3xl bg-amber-50/50 dark:bg-amber-900/10 border border-amber-100/50 dark:border-amber-800/30">
                            <h3 className="text-lg font-semibold text-amber-800 dark:text-amber-200 mb-2">Growth Stages</h3>
                            <p className="text-amber-700/80 dark:text-amber-300/80 leading-relaxed">
                                Recording growth stages helps in predicting harvest times and identifying potential issues early.
                                Regular logging ensures you stay on top of your production schedule.
                            </p>
                        </div>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    );
}
