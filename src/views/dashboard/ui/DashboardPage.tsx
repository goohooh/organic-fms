"use client";

import { DashboardOverview } from "@/widgets/DashboardOverview";
import { Button } from "@/shared/ui/button";
import { Plus, ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { useTranslations } from "next-intl";

export function DashboardPage() {
    const t = useTranslations('Dashboard');

    return (
        <div className="flex flex-col gap-8">
            {/* Hero Section */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary to-emerald-600 px-6 py-12 shadow-2xl sm:px-12 sm:py-16 lg:px-16">
                <div className="relative z-10 flex flex-col gap-4 max-w-2xl">
                    <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                        {t('greeting')}
                    </h1>
                    <p className="text-lg text-emerald-50 max-w-xl">
                        {t('statusMessage')}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-3">
                        <Link href="/input">
                            <Button size="lg" className="bg-white text-primary hover:bg-white/90 border-none shadow-lg">
                                <Plus className="mr-2 h-5 w-5" />
                                {t('logData')}
                            </Button>
                        </Link>
                        <Link href="/schedule">
                            <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 hover:text-white backdrop-blur-sm">
                                {t('viewSchedule')}
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Decorative Pattern */}
                <div className="absolute right-0 top-0 -mt-20 -mr-20 h-[400px] w-[400px] rounded-full bg-white/5 blur-3xl" />
                <div className="absolute bottom-0 right-20 -mb-20 h-[300px] w-[300px] rounded-full bg-emerald-400/20 blur-3xl" />
            </div>

            <DashboardOverview />

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <Card className="col-span-2 lg:col-span-2 h-full">
                    <CardHeader>
                        <CardTitle>{t('recentActivity')}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col gap-4">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors">
                                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                                        {i}
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-medium">Watered Tomato Patch</p>
                                        <p className="text-sm text-muted-foreground">2 hours ago • North Field</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <Card className="h-full bg-gradient-to-br from-accent/5 to-transparent border-accent/20">
                    <CardHeader>
                        <CardTitle className="text-accent-foreground">{t('quickTips')}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">
                            Consider adding mulch to the strawberry beds to retain moisture during this dry spell.
                        </p>
                        <Button variant="outline" className="w-full border-accent/50 text-accent-foreground hover:bg-accent/10">
                            Read More
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
