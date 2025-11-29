"use client";

import { use } from "react";
import { Download, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const reports = [
    { id: "1", name: "Profit & Loss Statement", period: "November 2025", type: "P&L", size: "245 KB" },
    { id: "2", name: "Balance Sheet", period: "Q3 2025", type: "Balance Sheet", size: "182 KB" },
    { id: "3", name: "Cash Flow Statement", period: "November 2025", type: "Cash Flow", size: "156 KB" },
    { id: "4", name: "Tax Report", period: "Q3 2025", type: "Tax", size: "198 KB" },
];

const quickStats = [
    { label: "Revenue", value: "AED 485K", change: "+12.5%" },
    { label: "Expenses", value: "AED 285K", change: "+8.2%" },
    { label: "Net Profit", value: "AED 200K", change: "+18.3%" },
    { label: "Profit Margin", value: "41.2%", change: "+2.1%" },
];

export default function ReportsPage({
    params,
}: {
    params: Promise<{ company_name: string }>;
}) {
    const { company_name } = use(params);

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Financial Reports</h1>
                <p className="text-muted-foreground">Generate and download financial reports.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-4">
                {quickStats.map((stat) => (
                    <Card key={stat.label}>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stat.value}</div>
                            <p className="text-xs text-green-600 mt-1">{stat.change} vs last month</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Available Reports</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {reports.map((report) => (
                            <div key={report.id} className="flex items-center justify-between p-4 border border-border/40 rounded-lg hover:bg-muted/50 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                                        <FileText className="h-5 w-5 text-primary" />
                                    </div>
                                    <div>
                                        <h4 className="font-medium">{report.name}</h4>
                                        <p className="text-sm text-muted-foreground">{report.period} • {report.type} • {report.size}</p>
                                    </div>
                                </div>
                                <Button variant="outline" size="sm">
                                    <Download className="w-4 h-4 mr-2" />
                                    Download
                                </Button>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Generate New Report</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-4 md:grid-cols-3">
                        <Button variant="outline" className="h-24 flex-col gap-2">
                            <FileText className="h-6 w-6" />
                            <span>P&L Statement</span>
                        </Button>
                        <Button variant="outline" className="h-24 flex-col gap-2">
                            <FileText className="h-6 w-6" />
                            <span>Balance Sheet</span>
                        </Button>
                        <Button variant="outline" className="h-24 flex-col gap-2">
                            <FileText className="h-6 w-6" />
                            <span>Cash Flow</span>
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
