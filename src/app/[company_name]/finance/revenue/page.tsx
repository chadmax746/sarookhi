"use client";

import { use } from "react";
import { TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

const revenueStreams = [
    { source: "Product Sales", amount: "285,000", percentage: 59, color: "bg-blue-500" },
    { source: "Consulting Services", amount: "120,000", percentage: 25, color: "bg-green-500" },
    { source: "Subscriptions", amount: "55,000", percentage: 11, color: "bg-purple-500" },
    { source: "Other", amount: "25,000", percentage: 5, color: "bg-orange-500" },
];

const monthlyRevenue = [
    { month: "November", revenue: "485,000", growth: "+12%" },
    { month: "October", revenue: "432,000", growth: "+8%" },
    { month: "September", revenue: "401,000", growth: "+15%" },
    { month: "August", revenue: "348,000", growth: "+5%" },
];

export default function RevenuePage({
    params,
}: {
    params: Promise<{ company_name: string }>;
}) {
    const { company_name } = use(params);
    const currentMonth = new Date().toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Revenue</h1>
                <p className="text-muted-foreground">Monitor revenue streams and growth.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue ({currentMonth})</CardTitle>
                        <TrendingUp className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">AED 485,000</div>
                        <p className="text-xs text-green-600 mt-1">+12.5% from last month</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">YTD Revenue</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">AED 4.8M</div>
                        <p className="text-xs text-green-600 mt-1">+18.3% YoY</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Average Monthly</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">AED 436K</div>
                        <p className="text-xs text-muted-foreground mt-1">Last 12 months</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Revenue by Source - {currentMonth}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {revenueStreams.map((stream) => (
                                <div key={stream.source} className="space-y-2">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="font-medium">{stream.source}</span>
                                        <span className="text-muted-foreground">AED {stream.amount}</span>
                                    </div>
                                    <div className="w-full bg-muted rounded-full h-2">
                                        <div
                                            className={`${stream.color} h-2 rounded-full`}
                                            style={{ width: `${stream.percentage}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Monthly Trend</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Month</TableHead>
                                    <TableHead className="text-right">Revenue</TableHead>
                                    <TableHead className="text-right">Growth</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {monthlyRevenue.map((data, i) => (
                                    <TableRow key={i}>
                                        <TableCell className="font-medium">{data.month}</TableCell>
                                        <TableCell className="text-right">AED {data.revenue}</TableCell>
                                        <TableCell className="text-right">
                                            <span className="text-green-600 font-medium">{data.growth}</span>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
