"use client";

import { use } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

const expenses = [
    { id: "1", description: "Office Rent - December", category: "Operations", amount: "12,000", date: "2025-11-28", status: "Paid" },
    { id: "2", description: "Software Licenses (Annual)", category: "IT", amount: "5,200", date: "2025-11-27", status: "Paid" },
    { id: "3", description: "Marketing Campaign", category: "Marketing", amount: "8,500", date: "2025-11-25", status: "Pending" },
    { id: "4", description: "Office Supplies", category: "Operations", amount: "1,250", date: "2025-11-24", status: "Paid" },
];

const categoryTotals = [
    { category: "Salaries", amount: "185,000", color: "bg-blue-500" },
    { category: "Operations", amount: "45,000", color: "bg-green-500" },
    { category: "Marketing", amount: "30,000", color: "bg-purple-500" },
    { category: "IT", amount: "25,000", color: "bg-orange-500" },
];

export default function ExpensesPage({
    params,
}: {
    params: Promise<{ company_name: string }>;
}) {
    const { company_name } = use(params);
    const currentMonth = new Date().toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Expenses</h1>
                    <p className="text-muted-foreground">Track and manage business expenses.</p>
                </div>
                <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Expense
                </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Monthly Expenses - {currentMonth}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {categoryTotals.map((cat) => (
                                <div key={cat.category} className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className={`h-3 w-3 rounded-full ${cat.color}`} />
                                        <span className="text-sm font-medium">{cat.category}</span>
                                    </div>
                                    <span className="text-sm font-bold">AED {cat.amount}</span>
                                </div>
                            ))}
                            <div className="pt-4 border-t border-border/40 flex items-center justify-between">
                                <span className="font-semibold">Total</span>
                                <span className="text-lg font-bold">AED 285,000</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Expense Summary</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-muted-foreground">Total Expenses</span>
                                <span className="text-2xl font-bold">AED 285K</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-muted-foreground">Paid</span>
                                <span className="text-lg font-semibold text-green-600">AED 258K</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-muted-foreground">Pending</span>
                                <span className="text-lg font-semibold text-orange-600">AED 27K</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Recent Expenses</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Description</TableHead>
                                <TableHead>Category</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead className="text-right">Amount</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {expenses.map((expense) => (
                                <TableRow key={expense.id}>
                                    <TableCell className="font-medium">{expense.description}</TableCell>
                                    <TableCell>
                                        <Badge variant="outline">{expense.category}</Badge>
                                    </TableCell>
                                    <TableCell className="text-muted-foreground">{expense.date}</TableCell>
                                    <TableCell className="text-right font-bold">AED {expense.amount}</TableCell>
                                    <TableCell>
                                        <Badge variant={expense.status === "Paid" ? "default" : "secondary"}>
                                            {expense.status}
                                        </Badge>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
