"use client";

import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { Home, Sprout, Calendar, DollarSign, Settings, BookOpen } from "lucide-react";
import { cn } from "@/shared/lib/utils";

export function Sidebar() {
    const t = useTranslations('Navigation');

    const navigation = [
        { name: t('dashboard'), href: "/", icon: Home },
        { name: t('farmInput'), href: "/input", icon: Sprout },
        { name: t('schedule'), href: "/schedule", icon: Calendar },
        { name: t('finance'), href: "/finance", icon: DollarSign },
        { name: t('knowledge'), href: "/knowledge", icon: BookOpen },
    ];

    return (
        <div className="hidden border-r border-white/10 bg-gradient-to-b from-primary to-primary/90 text-primary-foreground md:block md:w-64 lg:w-72 h-screen fixed left-0 top-0 overflow-y-auto shadow-xl z-50">
            <div className="flex h-full max-h-screen flex-col gap-2">
                <div className="flex h-20 items-center px-6 lg:px-8">
                    <Link href="/" className="flex items-center gap-3 font-bold text-xl tracking-tight">
                        <div className="p-2 bg-white/20 rounded-xl backdrop-blur-sm">
                            <Sprout className="h-6 w-6 text-white" />
                        </div>
                        <span>Organic FMS</span>
                    </Link>
                </div>
                <div className="flex-1 py-4">
                    <nav className="grid items-start px-4 text-sm font-medium gap-2">
                        {navigation.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="flex items-center gap-3 rounded-xl px-4 py-3 text-primary-foreground/80 transition-all hover:text-white hover:bg-white/10 hover:shadow-inner"
                            >
                                <item.icon className="h-5 w-5" />
                                {item.name}
                            </Link>
                        ))}
                    </nav>
                </div>
                <div className="mt-auto p-6">
                    <div className="flex items-center gap-3 rounded-xl px-4 py-3 text-primary-foreground/70 hover:text-white hover:bg-white/10 cursor-pointer transition-colors">
                        <Settings className="h-5 w-5" />
                        {t('settings')}
                    </div>
                </div>
            </div>
        </div>
    );
}
