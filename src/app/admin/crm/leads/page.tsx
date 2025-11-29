"use client";

import Link from "next/link";
import { Search, Filter, Plus, MoreHorizontal } from "lucide-react";

const leads = [
    {
        id: "1",
        company: "Tech Innovations LLC",
        contact: "Khalid Al-Mansouri",
        email: "khalid@techinnovations.ae",
        phone: "+971 50 234 5678",
        source: "Website",
        status: "New",
        value: "AED 45,000",
    },
    {
        id: "2",
        company: "Emirates Trading Co.",
        contact: "Layla Hassan",
        email: "layla@emiratestrading.ae",
        phone: "+971 50 345 6789",
        source: "Referral",
        status: "Contacted",
        value: "AED 78,000",
    },
    {
        id: "3",
        company: "Smart Solutions",
        contact: "Omar Abdullah",
        email: "omar@smartsolutions.ae",
        phone: "+971 50 456 7890",
        source: "LinkedIn",
        status: "Qualified",
        value: "AED 125,000",
    },
    {
        id: "4",
        company: "Future Tech Dubai",
        contact: "Amira Mohamed",
        email: "amira@futuretech.ae",
        phone: "+971 50 567 8901",
        source: "Cold Call",
        status: "New",
        value: "AED 32,000",
    },
];

const statusColors: Record<string, string> = {
    "New": "bg-blue-500/10 text-blue-500",
    "Contacted": "bg-yellow-500/10 text-yellow-500",
    "Qualified": "bg-green-500/10 text-green-500",
    "Lost": "bg-red-500/10 text-red-500",
};

export default function LeadsPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Leads</h1>
                    <p className="text-muted-foreground">Manage and qualify your sales leads.</p>
                </div>
                <Link
                    href="/admin/crm/leads/new"
                    className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors"
                >
                    <Plus className="w-4 h-4" />
                    Add Lead
                </Link>
            </div>

            <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
                <div className="p-4 border-b border-border flex items-center gap-4">
                    <div className="relative flex-1 max-w-sm">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <input
                            type="search"
                            placeholder="Search leads..."
                            className="pl-9 h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        />
                    </div>
                    <button className="flex items-center gap-2 px-3 py-2 border border-input rounded-md hover:bg-muted transition-colors text-sm font-medium">
                        <Filter className="w-4 h-4" />
                        Filter
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-muted/50 text-muted-foreground font-medium">
                            <tr>
                                <th className="px-6 py-3">Company</th>
                                <th className="px-6 py-3">Contact</th>
                                <th className="px-6 py-3">Source</th>
                                <th className="px-6 py-3">Status</th>
                                <th className="px-6 py-3">Value</th>
                                <th className="px-6 py-3 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {leads.map((lead) => (
                                <tr key={lead.id} className="hover:bg-muted/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="font-medium text-foreground">{lead.company}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div>
                                            <div className="text-foreground">{lead.contact}</div>
                                            <div className="text-xs text-muted-foreground">{lead.email}</div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-muted-foreground">{lead.source}</td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[lead.status]}`}>
                                            {lead.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 font-medium">{lead.value}</td>
                                    <td className="px-6 py-4 text-right">
                                        <Link
                                            href={`/admin/crm/leads/${lead.id}`}
                                            className="inline-flex items-center justify-center w-8 h-8 rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                                        >
                                            <MoreHorizontal className="w-4 h-4" />
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
