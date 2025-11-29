import { use } from "react";
import { Users, UserCheck, Calendar, DollarSign } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const stats = [
    { label: "Total Employees", value: "48", change: "+3", icon: Users, color: "text-blue-500" },
    { label: "Present Today", value: "45", change: "94%", icon: UserCheck, color: "text-green-500" },
    { label: "Leave Requests", value: "5", change: "Pending", icon: Calendar, color: "text-orange-500" },
    { label: "Monthly Payroll", value: "AED 285K", change: "+2%", icon: DollarSign, color: "text-primary" },
];

const departments = [
    { name: "Engineering", count: 18, color: "bg-blue-500" },
    { name: "Sales", count: 12, color: "bg-green-500" },
    { name: "Marketing", count: 8, color: "bg-purple-500" },
    { name: "HR", count: 5, color: "bg-orange-500" },
    { name: "Finance", count: 5, color: "bg-pink-500" },
];

const recentActivities = [
    { employee: "Ahmed Hassan", action: "Joined the company", department: "Engineering", time: "Today" },
    { employee: "Sara Mohammed", action: "Leave approved", department: "Marketing", time: "Yesterday" },
    { employee: "Khalid Ali", action: "Promotion to Senior Developer", department: "Engineering", time: "2 days ago" },
];

export default function HRMSDashboardPage({
    params,
}: {
    params: Promise<{ company_name: string }>;
}) {
    const { company_name } = use(params);
    const displayName = company_name.replace(/-/g, ' ');

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight capitalize">{displayName} - HRMS</h1>
                <p className="text-muted-foreground">Manage your workforce efficiently.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <Card key={stat.label}>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
                                <Icon className={`h-4 w-4 ${stat.color}`} />
                            </CardHeader>
                            <CardContent>
                                <div className="flex items-center">
                                    <div className="text-2xl font-bold">{stat.value}</div>
                                    <span className="ml-auto text-xs text-muted-foreground font-medium bg-muted px-2 py-0.5 rounded-full">
                                        {stat.change}
                                    </span>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Department Breakdown</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {departments.map((dept) => (
                                <div key={dept.name} className="flex items-center">
                                    <div className={`h-3 w-3 rounded-full ${dept.color} mr-3`} />
                                    <div className="flex-1">
                                        <p className="text-sm font-medium">{dept.name}</p>
                                    </div>
                                    <span className="text-sm font-bold">{dept.count}</span>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Recent Activities</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {recentActivities.map((activity, i) => (
                                <div key={i} className="flex items-start gap-3">
                                    <div className="h-2 w-2 rounded-full bg-primary mt-2" />
                                    <div className="flex-1">
                                        <p className="text-sm font-medium">{activity.employee}</p>
                                        <p className="text-xs text-muted-foreground">{activity.action} • {activity.department}</p>
                                    </div>
                                    <span className="text-xs text-muted-foreground">{activity.time}</span>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
