"use client";

import { CropCalendar } from "@/widgets/CropCalendar";
import { TaskList } from "@/features/manage-tasks";
import { useTranslations } from "next-intl";

export function SchedulePage() {
    const t = useTranslations('Schedule');

    return (
        <div className="flex flex-col gap-8 max-w-7xl mx-auto">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight text-foreground">{t('title')}</h1>
                <p className="text-muted-foreground text-lg">
                    {t('description')}
                </p>
            </div>

            <div className="grid gap-8 xl:grid-cols-12">
                <div className="xl:col-span-8 order-2 xl:order-1">
                    <CropCalendar />
                </div>
                <div className="xl:col-span-4 order-1 xl:order-2">
                    <div className="sticky top-24">
                        <TaskList />
                    </div>
                </div>
            </div>
        </div>
    );
}
