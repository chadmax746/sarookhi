"use client";

import { Phone, Calendar, Mail, Plus } from "lucide-react";

const activities = [
    {
        id: "1",
        type: "call",
        title: "Follow-up Call",
        contact: "Khalid Al-Mansouri",
        company: "Tech Innovations",
        date: "2025-11-28 14:00",
        status: "Completed",
    },
    {
        id: "2",
        type: "meeting",
        title: "Product Demo",
        contact: "Layla Hassan",
        company: "Emirates Trading",
        date: "2025-11-29 10:00",
        status: "Scheduled",
    },
    {
        id: "3",
        type: "email",
        title: "Proposal Sent",
        contact: "Omar Abdullah",
        company: "Smart Solutions",
        date: "2025-11-27 09:30",
        status: "Completed",
    },
    {
        id: "4",
        type: "call",
        title: "Discovery Call",
        contact: "Amira Mohamed",
        company: "Future Tech",
        date: "2025-11-30 15:00",
        status: "Scheduled",
    },
    {
        id: "5",
        type: "meeting",
        title: "Contract Review",
        contact: "Ahmed Al-Rashid",
        company: "Al-Rashid Group",
        date: "2025-12-01 11:00",
        status: "Scheduled",
    },
];

const IconComponent = ({ type }: { type: string }) => {
    switch (type) {
        case 'call':
            return <Phone className="w-4 h-4" />;
        case 'meeting':
            return <Calendar className="w-4 h-4" />;
        case 'email':
            return <Mail className="w-4 h-4" />;
        default:
            return <Calendar className="w-4 h-4" />;
    }
};

export default function ActivitiesPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Activities & Tasks</h1>
                    <p className="text-muted-foreground">Track your calls, meetings, and tasks.</p>
                </div>
                <button className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors">
                    <Plus className="w-4 h-4" />
                    Log Activity
                </button>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <div className="p-4 bg-card border border-border rounded-lg text-center">
                    <div className="text-2xl font-bold text-foreground">12</div>
                    <div className="text-sm text-muted-foreground">Calls This Week</div>
                </div>
                <div className="p-4 bg-card border border-border rounded-lg text-center">
                    <div className="text-2xl font-bold text-foreground">8</div>
                    <div className="text-sm text-muted-foreground">Meetings Scheduled</div>
                </div>
                <div className="p-4 bg-card border border-border rounded-lg text-center">
                    <div className="text-2xl font-bold text-foreground">25</div>
                    <div className="text-sm text-muted-foreground">Emails Sent</div>
                </div>
            </div>

            <div className="bg-card border border-border rounded-xl shadow-sm">
                <div className="p-4 border-b border-border">
                    <h2 className="text-lg font-semibold">Recent Activities</h2>
                </div>
                <div className="divide-y divide-border">
                    {activities.map((activity) => {
                        const typeColors = {
                            call: "bg-blue-500/10 text-blue-500",
                            meeting: "bg-green-500/10 text-green-500",
                            email: "bg-purple-500/10 text-purple-500",
                        };

                        const statusColors = {
                            Completed: "text-green-500 bg-green-500/10",
                            Scheduled: "text-blue-500 bg-blue-500/10",
                        };

                        return (
                            <div key={activity.id} className="p-4 hover:bg-muted/50 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className={`p-3 rounded-full ${typeColors[activity.type as keyof typeof typeColors]}`}>
                                        <IconComponent type={activity.type} />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-medium text-foreground">{activity.title}</h3>
                                        <p className="text-sm text-muted-foreground">
                                            {activity.contact} • {activity.company}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm font-medium text-foreground">{activity.date}</p>
                                        <span className={`text-xs px-2 py-0.5 rounded-full ${statusColors[activity.status as keyof typeof statusColors]}`}>
                                            {activity.status}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
