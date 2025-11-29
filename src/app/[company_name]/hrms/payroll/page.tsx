"use client";

import { use } from "react";
import { DollarSign, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

const payrollData = [
    { id: "1", name: "Ahmed Hassan", empId: "EMP001", department: "Engineering", baseSalary: "15,000", allowances: "2,000", deductions: "500", netSalary: "16,500" },
    { id: "2", name: "Sara Mohammed", empId: "EMP002", department: "Marketing", baseSalary: "12,000", allowances: "1,500", deductions: "400", netSalary: "13,100" },
    { id: "3", name: "Khalid Ali", empId: "EMP003", department: "Engineering", baseSalary: "10,000", allowances: "1,000", deductions: "300", netSalary: "10,700" },
    { id: "4", name: "Fatima Zahra", empId: "EMP004", department: "HR", baseSalary: "9,000", allowances: "1,000", deductions: "250", netSalary: "9,750" },
];

export default function PayrollPage({
    params,
}: {
    params: Promise<{ company_name: string }>;
}) {
    const { company_name } = use(params);
    const currentMonth = new Date().toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });

    const totalPayroll = payrollData.reduce((sum, emp) => sum + parseFloat(emp.netSalary.replace(/,/g, '')), 0);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Payroll</h1>
                    <p className="text-muted-foreground">Manage employee salaries and payroll.</p>
                </div>
                <Button>
                    <Download className="w-4 h-4 mr-2" />
                    Export Payroll
                </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Total Payroll ({currentMonth})</CardTitle>
                        <DollarSign className="h-4 w-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">AED {totalPayroll.toLocaleString()}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Employees</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{payrollData.length}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Average Salary</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">AED {Math.round(totalPayroll / payrollData.length).toLocaleString()}</div>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Payroll Summary - {currentMonth}</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Employee</TableHead>
                                <TableHead>Department</TableHead>
                                <TableHead className="text-right">Base Salary</TableHead>
                                <TableHead className="text-right">Allowances</TableHead>
                                <TableHead className="text-right">Deductions</TableHead>
                                <TableHead className="text-right">Net Salary</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {payrollData.map((employee) => (
                                <TableRow key={employee.id}>
                                    <TableCell>
                                        <div>
                                            <div className="font-medium">{employee.name}</div>
                                            <div className="text-sm text-muted-foreground">{employee.empId}</div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-muted-foreground">{employee.department}</TableCell>
                                    <TableCell className="text-right">AED {employee.baseSalary}</TableCell>
                                    <TableCell className="text-right text-green-600">+{employee.allowances}</TableCell>
                                    <TableCell className="text-right text-red-600">-{employee.deductions}</TableCell>
                                    <TableCell className="text-right font-bold">AED {employee.netSalary}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
