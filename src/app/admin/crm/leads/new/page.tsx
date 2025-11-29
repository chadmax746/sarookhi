"use client";

import { useState } from "react";
import { ArrowLeft, Save } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function NewLeadPage() {
    const router = useRouter();
    const [lead, setLead] = useState({
        company: "",
        contact: "",
        email: "",
        phone: "",
        source: "Website",
        status: "New",
        estimatedValue: "",
        notes: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert("Lead created successfully!");
        router.push("/admin/crm/leads");
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4">
                <Link href="/admin/crm/leads" className="p-2 hover:bg-muted rounded-full transition-colors">
                    <ArrowLeft className="w-5 h-5 text-muted-foreground" />
                </Link>
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Add New Lead</h1>
                    <p className="text-muted-foreground">Create a new sales lead</p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                        <h3 className="text-lg font-semibold mb-4">Lead Information</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Company Name *</label>
                                <input
                                    required
                                    value={lead.company}
                                    onChange={(e) => setLead({ ...lead, company: e.target.value })}
                                    className="w-full p-2 rounded-md border border-input bg-background"
                                    placeholder="e.g., Tech Innovations LLC"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Contact Person *</label>
                                <input
                                    required
                                    value={lead.contact}
                                    onChange={(e) => setLead({ ...lead, contact: e.target.value })}
                                    className="w-full p-2 rounded-md border border-input bg-background"
                                    placeholder="e.g., Khalid Al-Mansouri"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Email *</label>
                                <input
                                    type="email"
                                    required
                                    value={lead.email}
                                    onChange={(e) => setLead({ ...lead, email: e.target.value })}
                                    className="w-full p-2 rounded-md border border-input bg-background"
                                    placeholder="contact@company.ae"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Phone *</label>
                                <input
                                    type="tel"
                                    required
                                    value={lead.phone}
                                    onChange={(e) => setLead({ ...lead, phone: e.target.value })}
                                    className="w-full p-2 rounded-md border border-input bg-background"
                                    placeholder="+971 50 123 4567"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Source</label>
                                <select
                                    value={lead.source}
                                    onChange={(e) => setLead({ ...lead, source: e.target.value })}
                                    className="w-full p-2 rounded-md border border-input bg-background"
                                >
                                    <option>Website</option>
                                    <option>Referral</option>
                                    <option>LinkedIn</option>
                                    <option>Cold Call</option>
                                    <option>Event</option>
                                    <option>Social Media</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Status</label>
                                <select
                                    value={lead.status}
                                    onChange={(e) => setLead({ ...lead, status: e.target.value })}
                                    className="w-full p-2 rounded-md border border-input bg-background"
                                >
                                    <option>New</option>
                                    <option>Contacted</option>
                                    <option>Qualified</option>
                                    <option>Lost</option>
                                </select>
                            </div>
                            <div className="md:col-span-2 space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Estimated Value (AED)</label>
                                <input
                                    type="number"
                                    value={lead.estimatedValue}
                                    onChange={(e) => setLead({ ...lead, estimatedValue: e.target.value })}
                                    className="w-full p-2 rounded-md border border-input bg-background"
                                    placeholder="0"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                        <h3 className="text-lg font-semibold mb-4">Additional Notes</h3>
                        <textarea
                            value={lead.notes}
                            onChange={(e) => setLead({ ...lead, notes: e.target.value })}
                            className="w-full h-32 p-2 rounded-md border border-input bg-background resize-none"
                            placeholder="Add any additional notes about this lead..."
                        />
                    </div>

                    <div className="flex gap-2">
                        <Link
                            href="/admin/crm/leads"
                            className="flex-1 px-4 py-2 border border-input rounded-lg hover:bg-muted transition-colors text-center"
                        >
                            Cancel
                        </Link>
                        <button
                            type="submit"
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                        >
                            <Save className="w-4 h-4" />
                            Create Lead
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}
