"use client";

import { KnowledgeSearch } from "@/features/knowledge-search";
import { useTranslations } from "next-intl";

export function KnowledgePage() {
    const t = useTranslations('Knowledge');

    return (
        <div className="flex flex-col gap-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">{t('title')}</h1>
                <p className="text-muted-foreground">
                    {t('description')}
                </p>
            </div>
            <div className="max-w-4xl">
                <KnowledgeSearch />
            </div>
        </div>
    );
}
