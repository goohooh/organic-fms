import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { Inter } from "next/font/google";
import { Sidebar } from "@/widgets/Sidebar";
import { Header } from "@/widgets/Header";
import { cn } from "@/shared/lib/utils";
import type { Metadata } from "next";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Organic Farm Management System",
    description: "Data-driven management for regenerative agriculture",
};

export default async function LocaleLayout({
    children,
    params
}: {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    const messages = await getMessages();

    return (
        <html lang={locale} suppressHydrationWarning>
            <body className={cn(inter.className, "min-h-screen bg-background antialiased")}>
                <NextIntlClientProvider messages={messages}>
                    <div className="flex min-h-screen flex-col md:flex-row">
                        {/* Desktop Sidebar */}
                        <Sidebar />

                        {/* Main Content Area */}
                        <div className="flex-1 flex flex-col min-h-screen md:pl-64 lg:pl-72 transition-all duration-300">
                            <Header />
                            <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full animate-in fade-in duration-500">
                                {children}
                            </main>
                        </div>
                    </div>
                </NextIntlClientProvider>
            </body>
        </html>
    );
}
