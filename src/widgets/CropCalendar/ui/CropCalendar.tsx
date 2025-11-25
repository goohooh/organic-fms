"use client";

import { useState } from "react";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths } from "date-fns";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { cn } from "@/shared/lib/utils";

export function CropCalendar() {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);

    const firstDayOfMonth = startOfMonth(currentDate);
    const lastDayOfMonth = endOfMonth(currentDate);

    const days = eachDayOfInterval({
        start: firstDayOfMonth,
        end: lastDayOfMonth,
    });

    const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
    const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

    // Mock events
    const events = [
        { date: new Date(currentDate.getFullYear(), currentDate.getMonth(), 5), title: "Plant Tomatoes", type: "planting" },
        { date: new Date(currentDate.getFullYear(), currentDate.getMonth(), 12), title: "Watering", type: "task" },
        { date: new Date(currentDate.getFullYear(), currentDate.getMonth(), 20), title: "Harvest Lettuce", type: "harvest" },
    ];

    const getEventsForDay = (day: Date) => {
        return events.filter(event => isSameDay(event.date, day));
    };

    return (
        <Card className="w-full overflow-hidden border-none shadow-xl bg-white/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-6 bg-gradient-to-r from-primary/5 to-transparent">
                <CardTitle className="text-2xl font-bold text-primary tracking-tight">
                    {format(currentDate, "MMMM yyyy")}
                </CardTitle>
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon" onClick={prevMonth} className="h-8 w-8 rounded-full border-primary/20 hover:bg-primary/10 hover:text-primary">
                        <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" onClick={nextMonth} className="h-8 w-8 rounded-full border-primary/20 hover:bg-primary/10 hover:text-primary">
                        <ChevronRight className="h-4 w-4" />
                    </Button>
                    <Button size="sm" className="ml-2 rounded-full shadow-lg shadow-primary/20">
                        <Plus className="mr-2 h-4 w-4" />
                        Add Plan
                    </Button>
                </div>
            </CardHeader>
            <CardContent className="p-6">
                <div className="grid grid-cols-7 gap-4 text-center text-sm font-semibold mb-4">
                    {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                        <div key={day} className="text-muted-foreground uppercase tracking-wider text-xs">
                            {day}
                        </div>
                    ))}
                </div>
                <div className="grid grid-cols-7 gap-4">
                    {/* Padding for start of month */}
                    {Array.from({ length: firstDayOfMonth.getDay() }).map((_, i) => (
                        <div key={`empty-${i}`} className="h-32 rounded-2xl bg-muted/10" />
                    ))}

                    {days.map((day) => {
                        const dayEvents = getEventsForDay(day);
                        const isSelected = selectedDate && isSameDay(day, selectedDate);
                        const isToday = isSameDay(day, new Date());

                        return (
                            <div
                                key={day.toString()}
                                className={cn(
                                    "h-32 p-3 rounded-2xl cursor-pointer transition-all duration-200 flex flex-col gap-2 relative group",
                                    isSelected ? "ring-2 ring-primary ring-offset-2 bg-primary/5" : "bg-card hover:shadow-md hover:-translate-y-1 border border-border/50",
                                    isToday && "bg-accent/5"
                                )}
                                onClick={() => setSelectedDate(day)}
                            >
                                <div className={cn(
                                    "text-right text-sm font-medium transition-colors",
                                    isToday ? "text-accent font-bold" : "text-muted-foreground group-hover:text-foreground"
                                )}>
                                    {format(day, "d")}
                                </div>
                                <div className="flex flex-col gap-1.5 overflow-y-auto custom-scrollbar">
                                    {dayEvents.map((event, index) => (
                                        <div
                                            key={index}
                                            className={cn(
                                                "text-[10px] px-2 py-1 rounded-md truncate font-medium shadow-sm transition-transform hover:scale-105",
                                                event.type === "planting" && "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-100",
                                                event.type === "harvest" && "bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-100",
                                                event.type === "task" && "bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-100",
                                            )}
                                        >
                                            {event.title}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </CardContent>
        </Card>
    );
}
