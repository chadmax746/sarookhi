import { Users, TrendingUp, Target, DollarSign, Phone, Calendar } from "lucide-react";

const stats = [
    {
        label: "Total Leads",
        value: "142",
        change: "+12%",
        icon: Users,
        color: "text-blue-500",
    },
    {
        label: "Active Deals",
        value: "38",
        change: "+8%",
        icon: Target,
        color: "text-green-500",
    },
    {
        label: "Pipeline Value",
        value: "AED 1.2M",
        change: "+24%",
        icon: DollarSign,
        color: "text-primary",
    },
    {
        label: "Conversion Rate",
        value: "32%",
        change: "+5%",
        icon: TrendingUp,
        color: "text-purple-500",
    },
];

const recentActivities = [
    { type: "call", contact: "Ahmed Al-Maktoum", company: "Dubai Logistics", time: "2 hours ago" },
    { type: "meeting", contact: "Sarah Johnson", company: "Global Tech", time: "4 hours ago" },
    { type: "email", contact: "Mohammed Rashid", company: "Future Vision", time: "Yesterday" },
    { type: "call", contact: "Fatima Al-Zahra", company: "Creative Design", time: "2 days ago" },
];

export default function CRMPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">CRM Dashboard</h1>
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
                        <button className="text-sm text-primary hover:underline">View All</button>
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
                                    <p className="text-sm font-medium">{activity.contact}</p>
                                    <p className="text-xs text-muted-foreground">{activity.company}</p>
                                </div>
                                <span className="text-xs text-muted-foreground">{activity.time}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="p-6 rounded-xl border border-border bg-card shadow-sm">
                    <h3 className="font-semibold mb-4">Quick Actions</h3>
                    <div className="grid grid-cols-2 gap-3">
                        <button className="p-4 border border-border rounded-lg hover:bg-muted transition-colors text-left">
                            <Users className="w-5 h-5 text-primary mb-2" />
                            <p className="text-sm font-medium">Add Lead</p>
                        </button>
                        <button className="p-4 border border-border rounded-lg hover:bg-muted transition-colors text-left">
                            <Target className="w-5 h-5 text-green-500 mb-2" />
                            <p className="text-sm font-medium">New Deal</p>
                        </button>
                        <button className="p-4 border border-border rounded-lg hover:bg-muted transition-colors text-left">
                            <Phone className="w-5 h-5 text-blue-500 mb-2" />
                            <p className="text-sm font-medium">Log Call</p>
                        </button>
                        <button className="p-4 border border-border rounded-lg hover:bg-muted transition-colors text-left">
                            <Calendar className="w-5 h-5 text-purple-500 mb-2" />
                            <p className="text-sm font-medium">Schedule Meeting</p>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
