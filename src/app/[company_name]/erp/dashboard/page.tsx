import { use } from "react";
import Link from "next/link";
import { Settings, Users, Shield, Package } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const modules = [
    { name: "CRM", status: "Active", users: 12, icon: Package, color: "text-blue-500" },
    { name: "HRMS", status: "Active", users: 8, icon: Users, color: "text-green-500" },
    { name: "Finance", status: "Active", users: 5, icon: Package, color: "text-purple-500" },
    { name: "Inventory", status: "Active", users: 6, icon: Package, color: "text-orange-500" },
];

const quickStats = [
    { label: "Active Modules", value: "4", icon: Package },
    { label: "Total Users", value: "48", icon: Users },
    { label: "Active Roles", value: "8", icon: Shield },
    { label: "Permissions", value: "24", icon: Settings },
];

const recentActivity = [
    { action: "Module activated", detail: "Finance module enabled", user: "Admin", time: "2 hours ago" },
    { action: "Role created", detail: "Sales Manager role added", user: "HR Admin", time: "5 hours ago" },
    { action: "Permission updated", detail: "CRM access granted to Marketing team", user: "Admin", time: "1 day ago" },
];

export default function ERPDashboardPage({
    params,
}: {
    params: Promise<{ company_name: string }>;
}) {
    const { company_name } = use(params);
    const displayName = company_name.replace(/-/g, ' ');

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight capitalize">{displayName} - ERP Admin</h1>
                <p className="text-muted-foreground">Manage your ERP system, modules, and permissions.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {quickStats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <Card key={stat.label}>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
                                <Icon className="h-4 w-4 text-primary" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{stat.value}</div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Active Modules</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {modules.map((module) => {
                                const Icon = module.icon;
                                return (
                                    <div key={module.name} className="flex items-center justify-between p-3 border border-border/40 rounded-lg">
                                        <div className="flex items-center gap-3">
                                            <Icon className={`h-5 w-5 ${module.color}`} />
                                            <div>
                                                <p className="text-sm font-medium">{module.name}</p>
                                                <p className="text-xs text-muted-foreground">{module.users} active users</p>
                                            </div>
                                        </div>
                                        <Badge variant="default">{module.status}</Badge>
                                    </div>
                                );
                            })}
                        </div>
                        <Link href={`/${company_name}/erp/modules`}>
                            <div className="mt-4 text-sm text-primary hover:underline">Manage Modules →</div>
                        </Link>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Recent Activity</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {recentActivity.map((activity, i) => (
                                <div key={i} className="flex items-start gap-3">
                                    <div className="h-2 w-2 rounded-full bg-primary mt-2" />
                                    <div className="flex-1">
                                        <p className="text-sm font-medium">{activity.action}</p>
                                        <p className="text-xs text-muted-foreground">{activity.detail}</p>
                                        <p className="text-xs text-muted-foreground mt-1">{activity.user} • {activity.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
