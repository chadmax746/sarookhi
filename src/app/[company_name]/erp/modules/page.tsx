"use client";

import { use, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const modules = [
    {
        id: "crm",
        name: "CRM",
        description: "Customer Relationship Management",
        status: "active",
        users: 12,
        features: ["Leads", "Deals", "Contacts", "Activities"]
    },
    {
        id: "hrms",
        name: "HRMS",
        description: "Human Resource Management System",
        status: "active",
        users: 8,
        features: ["Employees", "Attendance", "Leave", "Payroll"]
    },
    {
        id: "finance",
        name: "Finance",
        description: "Financial Management",
        status: "active",
        users: 5,
        features: ["Invoices", "Expenses", "Revenue", "Reports"]
    },
    {
        id: "inventory",
        name: "Inventory",
        description: "Inventory Management System",
        status: "active",
        users: 6,
        features: ["Products", "Stock", "Orders", "Suppliers"]
    },
];

export default function ModulesPage({
    params,
}: {
    params: Promise<{ company_name: string }>;
}) {
    const { company_name } = use(params);
    const [moduleStates, setModuleStates] = useState(modules);

    const toggleModule = (id: string) => {
        setModuleStates(moduleStates.map(m =>
            m.id === id ? { ...m, status: m.status === "active" ? "inactive" : "active" } : m
        ));
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Module Settings</h1>
                <p className="text-muted-foreground">Enable or disable ERP modules for your organization.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                {moduleStates.map((module) => (
                    <Card key={module.id}>
                        <CardHeader>
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <CardTitle>{module.name}</CardTitle>
                                    <p className="text-sm text-muted-foreground mt-1">{module.description}</p>
                                </div>
                                <Badge variant={module.status === "active" ? "default" : "secondary"}>
                                    {module.status}
                                </Badge>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div>
                                    <p className="text-sm font-medium mb-2">Features:</p>
                                    <div className="flex flex-wrap gap-2">
                                        {module.features.map((feature) => (
                                            <span key={feature} className="text-xs bg-muted px-2 py-1 rounded">
                                                {feature}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <div className="flex items-center justify-between pt-4 border-t border-border/40">
                                    <span className="text-sm text-muted-foreground">{module.users} active users</span>
                                    <Button
                                        variant={module.status === "active" ? "outline" : "default"}
                                        size="sm"
                                        onClick={() => toggleModule(module.id)}
                                    >
                                        {module.status === "active" ? "Disable" : "Enable"}
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
