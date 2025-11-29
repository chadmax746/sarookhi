"use client";

import { use } from "react";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const stockMovements = [
    { id: "1", product: "Wireless Mouse", type: "In", quantity: 50, date: "2025-11-28", reference: "PO-1245" },
    { id: "2", product: "USB Cable Type-C", type: "Out", quantity: 25, date: "2025-11-28", reference: "SO-8901" },
    { id: "3", product: "Laptop Stand", type: "Out", quantity: 10, date: "2025-11-27", reference: "SO-8900" },
    { id: "4", product: "Office Chair", type: "In", quantity: 30, date: "2025-11-27", reference: "PO-1244" },
    { id: "5", product: "Desk Lamp", type: "Adjustment", quantity: 5, date: "2025-11-26", reference: "ADJ-001" },
];

export default function StockPage({
    params,
}: {
    params: Promise<{ company_name: string }>;
}) {
    const { company_name } = use(params);

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Stock Tracking</h1>
                <p className="text-muted-foreground">Monitor stock movements and inventory levels.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Stock In (This Month)</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">+285</div>
                        <p className="text-xs text-muted-foreground mt-1">Items received</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Stock Out (This Month)</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-red-600">-198</div>
                        <p className="text-xs text-muted-foreground mt-1">Items sold/shipped</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Net Change</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-primary">+87</div>
                        <p className="text-xs text-muted-foreground mt-1">Overall inventory</p>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Recent Stock Movements</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Product</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead className="text-right">Quantity</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead>Reference</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {stockMovements.map((movement) => (
                                <TableRow key={movement.id}>
                                    <TableCell className="font-medium">{movement.product}</TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            {movement.type === "In" ? (
                                                <TrendingUp className="w-4 h-4 text-green-500" />
                                            ) : movement.type === "Out" ? (
                                                <TrendingDown className="w-4 h-4 text-red-500" />
                                            ) : (
                                                <Minus className="w-4 h-4 text-blue-500" />
                                            )}
                                            <Badge variant={
                                                movement.type === "In" ? "default" :
                                                    movement.type === "Out" ? "destructive" : "secondary"
                                            }>
                                                {movement.type}
                                            </Badge>
                                        </div>
                                    </TableCell>
                                    <TableCell className={`text-right font-bold ${movement.type === "In" ? "text-green-600" :
                                            movement.type === "Out" ? "text-red-600" : "text-blue-600"
                                        }`}>
                                        {movement.type === "In" ? "+" : movement.type === "Out" ? "-" : "±"}{movement.quantity}
                                    </TableCell>
                                    <TableCell className="text-muted-foreground">{movement.date}</TableCell>
                                    <TableCell className="text-muted-foreground">{movement.reference}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
