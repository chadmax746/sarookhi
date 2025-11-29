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

const orders = [
    { id: "ORD-1245", supplier: "Tech Supplies", products: 3, total: "AED 4,250", status: "Pending", date: "2025-11-28" },
    { id: "ORD-1244", supplier: "Office Gear", products: 5, total: "AED 8,900", status: "Shipped", date: "2025-11-27" },
    { id: "ORD-1243", supplier: "Cable Pro", products: 2, total: "AED 2,100", status: "Delivered", date: "2025-11-25" },
    { id: "ORD-1242", supplier: "Tech Supplies", products: 4, total: "AED 5,600", status: "Delivered", date: "2025-11-24" },
];

export default function OrdersPage({
    params,
}: {
    params: Promise<{ company_name: string }>;
}) {
    const { company_name } = use(params);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Orders</h1>
                    <p className="text-muted-foreground">Manage purchase orders and track deliveries.</p>
                </div>
                <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Create Order
                </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Pending Orders</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">12</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">In Transit</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">8</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Delivered This Month</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">27</div>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Recent Orders</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Order ID</TableHead>
                                <TableHead>Supplier</TableHead>
                                <TableHead className="text-right">Products</TableHead>
                                <TableHead className="text-right">Total</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {orders.map((order) => (
                                <TableRow key={order.id}>
                                    <TableCell className="font-medium">{order.id}</TableCell>
                                    <TableCell>{order.supplier}</TableCell>
                                    <TableCell className="text-right">{order.products}</TableCell>
                                    <TableCell className="text-right font-bold">{order.total}</TableCell>
                                    <TableCell className="text-muted-foreground">{order.date}</TableCell>
                                    <TableCell>
                                        <Badge variant={
                                            order.status === "Delivered" ? "default" :
                                                order.status === "Shipped" ? "secondary" : "outline"
                                        }>
                                            {order.status}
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
