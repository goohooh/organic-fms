"use client";

import { LogExpenseForm } from "@/features/log-expense";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { ArrowUpRight, ArrowDownRight, DollarSign } from "lucide-react";
import { useTranslations } from "next-intl";

export function FinancePage() {
    const t = useTranslations('Finance');

    // Mock data for report
    const expenses = [
        { id: "1", date: "2023-10-01", category: "Seeds", description: "Winter Wheat Seeds", amount: 150.00 },
        { id: "2", date: "2023-10-05", category: "Labor", description: "Planting Crew", amount: 400.00 },
        { id: "3", date: "2023-10-10", category: "Fertilizer", description: "Organic Compost", amount: 200.00 },
    ];

    const totalExpenses = expenses.reduce((sum, item) => sum + item.amount, 0);

    return (
        <div className="flex flex-col gap-8 max-w-7xl mx-auto">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight text-foreground">{t('title')}</h1>
                <p className="text-muted-foreground text-lg">
                    {t('description')}
                </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
                <div className="lg:col-span-1 order-2 lg:order-1">
                    <LogExpenseForm />
                </div>

                <div className="lg:col-span-2 space-y-8 order-1 lg:order-2">
                    {/* Profitability Cards */}
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Card className="bg-gradient-to-br from-red-50 to-white dark:from-red-950/30 dark:to-card border-red-100/50">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between space-y-0 pb-2">
                                    <p className="text-sm font-medium text-muted-foreground">{t('totalExpenses')}</p>
                                    <div className="p-2 bg-red-100 dark:bg-red-900/50 rounded-full">
                                        <ArrowDownRight className="h-4 w-4 text-red-600" />
                                    </div>
                                </div>
                                <div className="text-2xl font-bold text-red-600">-${totalExpenses.toFixed(2)}</div>
                            </CardContent>
                        </Card>
                        <Card className="bg-gradient-to-br from-emerald-50 to-white dark:from-emerald-950/30 dark:to-card border-emerald-100/50">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between space-y-0 pb-2">
                                    <p className="text-sm font-medium text-muted-foreground">{t('netProfit')}</p>
                                    <div className="p-2 bg-emerald-100 dark:bg-emerald-900/50 rounded-full">
                                        <ArrowUpRight className="h-4 w-4 text-emerald-600" />
                                    </div>
                                </div>
                                <div className="text-2xl font-bold text-emerald-600">+${(1200 - totalExpenses).toFixed(2)}</div>
                                <p className="text-xs text-muted-foreground mt-1">Based on $1,200 projected revenue</p>
                            </CardContent>
                        </Card>
                    </div>

                    <Card className="overflow-hidden">
                        <CardHeader className="bg-muted/30 border-b">
                            <CardTitle>{t('recentExpenses')}</CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                            <div className="relative w-full overflow-auto">
                                <table className="w-full caption-bottom text-sm">
                                    <thead className="[&_tr]:border-b bg-muted/20">
                                        <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                            <th className="h-12 px-6 text-left align-middle font-medium text-muted-foreground">Date</th>
                                            <th className="h-12 px-6 text-left align-middle font-medium text-muted-foreground">Category</th>
                                            <th className="h-12 px-6 text-left align-middle font-medium text-muted-foreground">Description</th>
                                            <th className="h-12 px-6 text-right align-middle font-medium text-muted-foreground">Amount</th>
                                        </tr>
                                    </thead>
                                    <tbody className="[&_tr:last-child]:border-0">
                                        {expenses.map((expense) => (
                                            <tr key={expense.id} className="border-b transition-colors hover:bg-muted/50">
                                                <td className="p-6 align-middle font-medium">{expense.date}</td>
                                                <td className="p-6 align-middle">
                                                    <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">
                                                        {expense.category}
                                                    </span>
                                                </td>
                                                <td className="p-6 align-middle text-muted-foreground">{expense.description}</td>
                                                <td className="p-6 align-middle text-right font-bold text-foreground">${expense.amount.toFixed(2)}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
