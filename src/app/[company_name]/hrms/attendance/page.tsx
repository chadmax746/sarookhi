"use client";

import { use } from "react";
import { Calendar as CalendarIcon } from "lucide-react";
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

const attendance = [
    { id: "1", name: "Ahmed Hassan", empId: "EMP001", checkIn: "09:00 AM", checkOut: "06:00 PM", status: "Present", hours: "9h" },
    { id: "2", name: "Sara Mohammed", empId: "EMP002", checkIn: "09:15 AM", checkOut: "06:10 PM", status: "Late", hours: "9h" },
    { id: "3", name: "Khalid Ali", empId: "EMP003", checkIn: "08:55 AM", checkOut: "05:55 PM", status: "Present", hours: "9h" },
    { id: "4", name: "Fatima Zahra", empId: "EMP004", checkIn: "-", checkOut: "-", status: "On Leave", hours: "-" },
];

export default function AttendancePage({
    params,
}: {
    params: Promise<{ company_name: string }>;
}) {
    const { company_name } = use(params);
    const today = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' });

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Attendance</h1>
                    <p className="text-muted-foreground">Track daily employee attendance.</p>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CalendarIcon className="w-4 h-4" />
                    {today}
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-4">
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Present</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">45</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Absent</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-red-600">1</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Late</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-orange-600">1</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">On Leave</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-blue-600">1</div>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Today's Attendance</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Employee</TableHead>
                                <TableHead>Check In</TableHead>
                                <TableHead>Check Out</TableHead>
                                <TableHead>Hours</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {attendance.map((record) => (
                                <TableRow key={record.id}>
                                    <TableCell>
                                        <div>
                                            <div className="font-medium">{record.name}</div>
                                            <div className="text-sm text-muted-foreground">{record.empId}</div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-muted-foreground">{record.checkIn}</TableCell>
                                    <TableCell className="text-muted-foreground">{record.checkOut}</TableCell>
                                    <TableCell className="font-medium">{record.hours}</TableCell>
                                    <TableCell>
                                        <Badge variant={
                                            record.status === "Present" ? "default" :
                                                record.status === "Late" ? "secondary" :
                                                    record.status === "On Leave" ? "outline" : "destructive"
                                        }>
                                            {record.status}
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
