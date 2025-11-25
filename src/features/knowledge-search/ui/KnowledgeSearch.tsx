"use client";

import { Input } from "@/shared/ui/input";
import { Search } from "lucide-react";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { useTranslations } from "next-intl";

export function KnowledgeSearch() {
    const t = useTranslations('Knowledge');
    const [searchQuery, setSearchQuery] = useState("");

    // Mock knowledge base data
    const articles = [
        { id: 1, title: "Organic Pest Control", category: "Pest Management", summary: "Natural ways to control aphids and mites." },
        { id: 2, title: "Soil Health Basics", category: "Soil Management", summary: "Understanding NPK values and organic matter." },
        { id: 3, title: "Crop Rotation Guide", category: "Planning", summary: "Best practices for 4-year crop rotation cycles." },
    ];

    const filteredArticles = articles.filter(article =>
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="flex flex-col gap-6">
            <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder={t('searchPlaceholder')}
                    className="pl-9"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            <div className="grid gap-4">
                {filteredArticles.map((article) => (
                    <Card key={article.id} className="hover:bg-muted/50 transition-colors cursor-pointer">
                        <CardHeader>
                            <CardTitle className="text-lg">{article.title}</CardTitle>
                            <div className="text-xs text-muted-foreground px-2 py-1 bg-secondary rounded-full w-fit">
                                {article.category}
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">{article.summary}</p>
                        </CardContent>
                    </Card>
                ))}
                {filteredArticles.length === 0 && (
                    <div className="text-center py-12 text-muted-foreground">
                        No articles found matching your search.
                    </div>
                )}
            </div>
        </div>
    );
}
