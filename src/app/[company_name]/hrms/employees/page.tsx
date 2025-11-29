"use client";

import { use } from "react";
import Link from "next/link";
import { Search, Filter, Plus, MoreHorizontal } from "lucide-react";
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

const employees = [
    { id: "1", name: "Ahmed Hassan", empId: "EMP001", department: "Engineering", position: "Senior Developer", status: "Active", email: "ahmed.hassan@company.ae" },
    { id: "2", name: "Sara Mohammed", empId: "EMP002", department: "Marketing", position: "Marketing Manager", status: "Active", email: "sara.mohammed@company.ae" },
    { id: "3", name: "Khalid Ali", empId: "EMP003", department: "Engineering", position: "Frontend Developer", status: "Active", email: "khalid.ali@company.ae" },
    { id: "4", name: "Fatima Zahra", empId: "EMP004", department: "HR", position: "HR Specialist", status: "On Leave", email: "fatima.zahra@company.ae" },
];

export default function EmployeesPage({
    params,
}: {
    params: Promise<{ company_name: string }>;
}) {
    const { company_name } = use(params);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Employees</h1>
                    <p className="text-muted-foreground">Manage your workforce and employee details.</p>
                </div>
                <Link href={`/${company_name}/hrms/employees/new`}>
                    <Button>
                        <Plus className="w-4 h-4 mr-2" />
                        Add Employee
                    </Button>
                </Link>
            </div>

            <Card>
                <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                    <div className="relative flex-1 max-w-sm">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Search employees..."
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
                                <TableHead>Employee</TableHead>
                                <TableHead>Department</TableHead>
                                <TableHead>Position</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {employees.map((employee) => (
                                <TableRow key={employee.id}>
                                    <TableCell>
                                        <div>
                                            <div className="font-medium">{employee.name}</div>
                                            <div className="text-sm text-muted-foreground">{employee.empId} • {employee.email}</div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="secondary">{employee.department}</Badge>
                                    </TableCell>
                                    <TableCell className="text-muted-foreground">{employee.position}</TableCell>
                                    <TableCell>
                                        <Badge variant={employee.status === "Active" ? "default" : "outline"}>
                                            {employee.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Link href={`/${company_name}/hrms/employees/${employee.id}`}>
                                            <Button variant="ghost" size="icon">
                                                <MoreHorizontal className="w-4 h-4" />
                                            </Button>
                                        </Link>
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
