"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function MarketTrendsChart() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Market Trends</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="h-[200px] flex items-center justify-center bg-muted/20 rounded-md">
                    <p className="text-muted-foreground">Market Trends Chart Placeholder</p>
                </div>
            </CardContent>
        </Card>
    )
}
