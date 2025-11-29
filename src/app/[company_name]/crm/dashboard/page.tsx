import { use } from "react";
import { Users, TrendingUp, Target, DollarSign, Phone, Calendar } from "lucide-react";

const stats = [
    {
        label: "Total Leads",
        value: "28",
        change: "+8%",
        icon: Users,
        color: "text-blue-500",
    },
    {
        label: "Active Deals",
        value: "12",
        change: "+15%",
        icon: Target,
        color: "text-green-500",
    },
    {
        label: "Pipeline Value",
        value: "AED 450K",
        change: "+22%",
        icon: DollarSign,
        color: "text-primary",
    },
    {
        label: "Win Rate",
        value: "38%",
        change: "+3%",
        icon: TrendingUp,
        color: "text-purple-500",
    },
];

const recentActivities = [
    { type: "call", lead: "New Lead - ABC Trading", time: "1 hour ago" },
    { type: "meeting", lead: "Demo with XYZ Corp", time: "3 hours ago" },
    { type: "email", lead: "Proposal sent to 123 LLC", time: "Yesterday" },
    { type: "call", lead: "Follow-up with DEF Industries", time: "2 days ago" },
];

export default function CustomerCRMDashboardPage({
    params,
}: {
    params: Promise<{ company_name: string }>;
}) {
    const { company_name } = use(params);
    const displayName = company_name.replace(/-/g, ' ');

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight capitalize">{displayName} - CRM Dashboard</h1>
                <p className="text-muted-foreground">Manage your leads, deals, and customer relationships.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <div key={stat.label} className="p-6 rounded-xl border border-border bg-card text-card-foreground shadow-sm">
                            <div className="flex items-center justify-between space-y-0 pb-2">
                                <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                                <Icon className={`h-4 w-4 ${stat.color}`} />
                            </div>
                            <div className="flex items-center pt-2">
                                <div className="text-2xl font-bold">{stat.value}</div>
                                <span className="ml-auto text-xs text-green-500 font-medium bg-green-500/10 px-2 py-0.5 rounded-full">
                                    {stat.change}
                                </span>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                <div className="p-6 rounded-xl border border-border bg-card shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold">Recent Activities</h3>
                    </div>
                    <div className="space-y-4">
                        {recentActivities.map((activity, i) => (
                            <div key={i} className="flex items-center gap-4">
                                <div className={`h-9 w-9 rounded-full flex items-center justify-center ${activity.type === 'call' ? 'bg-blue-500/10' :
                                        activity.type === 'meeting' ? 'bg-green-500/10' : 'bg-purple-500/10'
                                    }`}>
                                    {activity.type === 'call' && <Phone className="w-4 h-4 text-blue-500" />}
                                    {activity.type === 'meeting' && <Calendar className="w-4 h-4 text-green-500" />}
                                    {activity.type === 'email' && <span className="text-purple-500 text-xs">@</span>}
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-medium">{activity.lead}</p>
                                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="p-6 rounded-xl border border-border bg-card shadow-sm">
                    <h3 className="font-semibold mb-4">Quick Stats</h3>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">Calls This Week</span>
                            <span className="text-lg font-bold">24</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">Meetings Scheduled</span>
                            <span className="text-lg font-bold">8</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">Emails Sent</span>
                            <span className="text-lg font-bold">42</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">New Contacts</span>
                            <span className="text-lg font-bold">15</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
