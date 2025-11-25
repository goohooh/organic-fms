"use client";

import { Menu, Sprout, Languages } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { useState } from "react";
import { Sidebar } from "@/widgets/Sidebar";
import { cn } from "@/shared/lib/utils";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useLocale } from "next-intl";

export function Header() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const pathname = usePathname();
    const router = useRouter();
    const locale = useLocale();

    const toggleLanguage = () => {
        const newLocale = locale === 'ko' ? 'en' : 'ko';
        router.replace(pathname, { locale: newLocale });
    };

    return (
        <>
            <header className="sticky top-0 z-40 flex h-16 items-center justify-between gap-4 border-b border-white/10 bg-white/50 px-6 backdrop-blur-md">
                <div className="flex items-center gap-4 md:hidden">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="-ml-2 text-foreground/80 hover:bg-white/20"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        <Menu className="h-6 w-6" />
                        <span className="sr-only">Toggle navigation menu</span>
                    </Button>
                    <div className="flex items-center gap-2 font-bold text-lg text-primary">
                        <Sprout className="h-5 w-5" />
                        <span>Organic FMS</span>
                    </div>
                </div>

                <div className="ml-auto flex items-center gap-2">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={toggleLanguage}
                        className="text-foreground/80 hover:bg-white/20"
                    >
                        <Languages className="mr-2 h-4 w-4" />
                        {locale === 'ko' ? 'English' : '한국어'}
                    </Button>
                </div>
            </header>

            {/* Mobile Sidebar Overlay */}
            {isMobileMenuOpen && (
                <div className="fixed inset-0 z-50 md:hidden">
                    <div
                        className="fixed inset-0 bg-black/20 backdrop-blur-sm"
                        onClick={() => setIsMobileMenuOpen(false)}
                    />
                    <div className="fixed inset-y-0 left-0 w-64 bg-background shadow-2xl animate-in slide-in-from-left duration-200">
                        <Sidebar />
                    </div>
                </div>
            )}
        </>
    );
}
