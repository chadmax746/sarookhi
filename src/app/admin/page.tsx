import { Users, CreditCard, TrendingUp, Activity } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const stats = [
    {
        label: "Total Customers",
        value: "1,234",
        change: "+12%",
        icon: Users,
        color: "text-blue-500",
    },
    {
        label: "Active Plans",
        value: "856",
        change: "+5%",
        icon: Activity,
        color: "text-green-500",
    },
    {
        label: "Monthly Revenue",
        value: "AED 45,231",
        change: "+18%",
        icon: CreditCard,
        color: "text-primary",
    },
    {
        label: "Growth",
        value: "24%",
        change: "+2%",
        icon: TrendingUp,
        color: "text-purple-500",
    },
];

export default function AdminDashboard() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                <p className="text-muted-foreground">Overview of your business performance.</p>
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
                                    <span className="ml-auto text-xs text-green-500 font-medium bg-green-500/10 px-2 py-0.5 rounded-full">
                                        {stat.change}
                                    </span>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4">
                    <CardHeader>
                        <CardTitle>Recent Customers</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <div key={i} className="flex items-center gap-4">
                                    <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-medium">
                                        C{i}
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-medium">Customer Name {i}</p>
                                        <p className="text-xs text-muted-foreground">company{i}@example.com</p>
                                    </div>
                                    <div className="text-sm font-medium">Premium Plan</div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <Card className="col-span-3">
                    <CardHeader>
                        <CardTitle>Recent Activity</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <div key={i} className="flex items-center gap-4">
                                    <div className="h-2 w-2 rounded-full bg-primary" />
                                    <div className="flex-1">
                                        <p className="text-sm">New subscription purchased</p>
                                        <p className="text-xs text-muted-foreground">2 hours ago</p>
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
