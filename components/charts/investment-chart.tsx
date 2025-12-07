"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function InvestmentChart() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Investment Growth</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="h-[200px] flex items-center justify-center bg-muted/20 rounded-md">
                    <p className="text-muted-foreground">Investment Chart Placeholder</p>
                </div>
            </CardContent>
        </Card>
    )
}
