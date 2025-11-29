"use client";

import { use } from "react";
import { Plus, Shield, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

const roles = [
    {
        id: "1",
        name: "Admin",
        users: 3,
        permissions: ["All Modules", "User Management", "Settings"],
        type: "System"
    },
    {
        id: "2",
        name: "Manager",
        users: 5,
        permissions: ["CRM", "HRMS", "Finance", "Inventory"],
        type: "Custom"
    },
    {
        id: "3",
        name: "Sales Representative",
        users: 12,
        permissions: ["CRM - View & Edit", "Contacts"],
        type: "Custom"
    },
    {
        id: "4",
        name: "HR Manager",
        users: 2,
        permissions: ["HRMS", "Employee Management"],
        type: "Custom"
    },
    {
        id: "5",
        name: "Accountant",
        users: 3,
        permissions: ["Finance", "Reports"],
        type: "Custom"
    },
];

export default function RolesPage({
    params,
}: {
    params: Promise<{ company_name: string }>;
}) {
    const { company_name } = use(params);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Roles & Permissions</h1>
                    <p className="text-muted-foreground">Manage user roles and access permissions.</p>
                </div>
                <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Create Role
                </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Total Roles</CardTitle>
                        <Shield className="h-4 w-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{roles.length}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Total Users</CardTitle>
                        <Users className="h-4 w-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{roles.reduce((sum, role) => sum + role.users, 0)}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Custom Roles</CardTitle>
                        <Shield className="h-4 w-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{roles.filter(r => r.type === "Custom").length}</div>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>All Roles</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Role Name</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead className="text-right">Users</TableHead>
                                <TableHead>Permissions</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {roles.map((role) => (
                                <TableRow key={role.id}>
                                    <TableCell className="font-medium">{role.name}</TableCell>
                                    <TableCell>
                                        <Badge variant={role.type === "System" ? "default" : "outline"}>
                                            {role.type}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">{role.users}</TableCell>
                                    <TableCell>
                                        <div className="flex flex-wrap gap-1">
                                            {role.permissions.slice(0, 2).map((perm, i) => (
                                                <span key={i} className="text-xs bg-muted px-2 py-0.5 rounded">
                                                    {perm}
                                                </span>
                                            ))}
                                            {role.permissions.length > 2 && (
                                                <span className="text-xs text-muted-foreground">
                                                    +{role.permissions.length - 2} more
                                                </span>
                                            )}
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="sm">
                                            Edit
                                        </Button>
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
