"use client";

import { use } from "react";
import { Plus, Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const products = [
    { id: "1", name: "Wireless Mouse", sku: "WM-001", category: "Electronics", stock: 145, price: "AED 89", status: "In Stock" },
    { id: "2", name: "USB Cable Type-C", sku: "UC-003", category: "Accessories", stock: 8, price: "AED 25", status: "Low Stock" },
    { id: "3", name: "Laptop Stand", sku: "LS-015", category: "Furniture", stock: 3, price: "AED 159", status: "Low Stock" },
    { id: "4", name: "Office Chair", sku: "OC-022", category: "Furniture", stock: 67, price: "AED 549", status: "In Stock" },
    { id: "5", name: "Desk Lamp", sku: "DL-008", category: "Lighting", stock: 0, price: "AED 129", status: "Out of Stock" },
];

export default function ProductsPage({
    params,
}: {
    params: Promise<{ company_name: string }>;
}) {
    const { company_name } = use(params);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Products</h1>
                    <p className="text-muted-foreground">Manage your product catalog and inventory.</p>
                </div>
                <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Product
                </Button>
            </div>

            <Card>
                <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                    <div className="relative flex-1 max-w-sm">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Search products..."
                            className="pl-9"
                        />
                    </div>
                    <Button variant="outline" size="sm">
                        <Filter className="w-4 h-4 mr-2" />
                        Filter
                    </Button>
                </CardHeader>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Product</TableHead>
                                <TableHead>Category</TableHead>
                                <TableHead className="text-right">Stock</TableHead>
                                <TableHead className="text-right">Price</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {products.map((product) => (
                                <TableRow key={product.id}>
                                    <TableCell>
                                        <div>
                                            <div className="font-medium">{product.name}</div>
                                            <div className="text-sm text-muted-foreground">SKU: {product.sku}</div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="outline">{product.category}</Badge>
                                    </TableCell>
                                    <TableCell className="text-right font-medium">{product.stock}</TableCell>
                                    <TableCell className="text-right font-medium">{product.price}</TableCell>
                                    <TableCell>
                                        <Badge variant={
                                            product.status === "In Stock" ? "default" :
                                                product.status === "Low Stock" ? "secondary" : "destructive"
                                        }>
                                            {product.status}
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
