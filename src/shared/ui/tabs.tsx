"use client";

import * as React from "react";
import { cn } from "@/shared/lib/utils";
import { createContext, useContext } from "react";

const TabsContext = createContext<{
    value: string;
    onValueChange: (value: string) => void;
} | null>(null);

const TabsRoot = ({
    defaultValue,
    value,
    onValueChange,
    children,
    className,
    ...props
}: React.HTMLAttributes<HTMLDivElement> & {
    defaultValue?: string;
    value?: string;
    onValueChange?: (value: string) => void;
}) => {
    const [internalValue, setInternalValue] = React.useState(defaultValue || "");
    const controlled = value !== undefined;
    const currentValue = controlled ? value : internalValue;
    const handleValueChange = (newValue: string) => {
        if (!controlled) setInternalValue(newValue);
        onValueChange?.(newValue);
    };

    return (
        <TabsContext.Provider value={{ value: currentValue || "", onValueChange: handleValueChange }}>
            <div className={cn("w-full", className)} {...props}>
                {children}
            </div>
        </TabsContext.Provider>
    );
};

const TabsListWrapper = React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
    <div
        ref={ref}
        className={cn(
            "inline-flex h-12 items-center justify-center rounded-full bg-muted/50 p-1 text-muted-foreground backdrop-blur-sm",
            className
        )}
        {...props}
    />
));
TabsListWrapper.displayName = "TabsList";

const TabsTriggerWrapper = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement> & { value: string }>(
    ({ className, value, ...props }, ref) => {
        const context = useContext(TabsContext);
        if (!context) throw new Error("TabsTrigger must be used within Tabs");
        const isActive = context.value === value;

        return (
            <button
                ref={ref}
                className={cn(
                    "inline-flex items-center justify-center whitespace-nowrap rounded-full px-6 py-2.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
                    isActive
                        ? "bg-white text-primary shadow-sm font-bold scale-105"
                        : "hover:bg-white/50 hover:text-foreground",
                    className
                )}
                onClick={() => context.onValueChange(value)}
                {...props}
            />
        );
    }
);
TabsTriggerWrapper.displayName = "TabsTrigger";

const TabsContentWrapper = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { value: string }>(
    ({ className, value, ...props }, ref) => {
        const context = useContext(TabsContext);
        if (!context) throw new Error("TabsContent must be used within Tabs");
        if (context.value !== value) return null;
        return (
            <div
                ref={ref}
                className={cn(
                    "mt-6 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 animate-in fade-in-50 slide-in-from-bottom-2 duration-300",
                    className
                )}
                {...props}
            />
        );
    }
);
TabsContentWrapper.displayName = "TabsContent";

export { TabsRoot as Tabs, TabsListWrapper as TabsList, TabsTriggerWrapper as TabsTrigger, TabsContentWrapper as TabsContent };
