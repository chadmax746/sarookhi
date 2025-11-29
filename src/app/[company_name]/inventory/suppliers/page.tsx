"use client";

import { use } from "react";
import { Plus, Phone, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const suppliers = [
    {
        id: "1",
        name: "Tech Supplies Co.",
        contact: "Ahmed Hassan",
        email: "contact@techsupplies.ae",
        phone: "+971 4 123 4567",
        location: "Dubai, UAE",
        products: 45,
        status: "Active"
    },
    {
        id: "2",
        name: "Office Gear LLC",
        contact: "Sara Mohammed",
        email: "sales@officegear.ae",
        phone: "+971 2 987 6543",
        location: "Abu Dhabi, UAE",
        products: 32,
        status: "Active"
    },
    {
        id: "3",
        name: "Cable Pro Trading",
        contact: "Khalid Ali",
        email: "info@cablepro.ae",
        phone: "+971 6 555 1234",
        location: "Sharjah, UAE",
        products: 18,
        status: "Active"
    },
    {
        id: "4",
        name: "Global Electronics",
        contact: "John Smith",
        email: "orders@globalelec.ae",
        phone: "+971 4 321 9876",
        location: "Dubai, UAE",
        products: 27,
        status: "Inactive"
    },
];

export default function SuppliersPage({
    params,
}: {
    params: Promise<{ company_name: string }>;
}) {
    const { company_name } = use(params);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Suppliers</h1>
                    <p className="text-muted-foreground">Manage your supplier relationships and contacts.</p>
                </div>
                <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Supplier
                </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {suppliers.map((supplier) => (
                    <Card key={supplier.id}>
                        <CardHeader>
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <CardTitle className="text-lg">{supplier.name}</CardTitle>
                                    <p className="text-sm text-muted-foreground mt-1">{supplier.contact}</p>
                                </div>
                                <Badge variant={supplier.status === "Active" ? "default" : "secondary"}>
                                    {supplier.status}
                                </Badge>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                <div className="flex items-center gap-2 text-sm">
                                    <Mail className="w-4 h-4 text-muted-foreground" />
                                    <span className="text-muted-foreground">{supplier.email}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                    <Phone className="w-4 h-4 text-muted-foreground" />
                                    <span className="text-muted-foreground">{supplier.phone}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                    <MapPin className="w-4 h-4 text-muted-foreground" />
                                    <span className="text-muted-foreground">{supplier.location}</span>
                                </div>
                                <div className="pt-2 border-t border-border/40">
                                    <p className="text-sm font-medium">{supplier.products} Products</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
