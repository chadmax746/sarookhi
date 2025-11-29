"use client";

import { useState, use } from "react";
import { ArrowLeft, Save, Target } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const getLead = (id: string) => {
    return {
        id,
        company: "Tech Innovations LLC",
        contact: "Khalid Al-Mansouri",
        email: "khalid@techinnovations.ae",
        phone: "+971 50 234 5678",
        source: "Website",
        status: "New",
        estimatedValue: "45000",
        notes: "Interested in our ERP solution for manufacturing operations.",
    };
};

export default function LeadDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const router = useRouter();
    const [lead, setLead] = useState(getLead(id));
    const [isEditing, setIsEditing] = useState(false);

    const handleSave = () => {
        setIsEditing(false);
        alert("Lead updated successfully!");
    };

    const handleConvertToDeal = () => {
        if (confirm("Convert this lead to a deal?")) {
            alert("Lead converted to deal!");
            router.push("/admin/crm/deals");
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link href="/admin/crm/leads" className="p-2 hover:bg-muted rounded-full transition-colors">
                        <ArrowLeft className="w-5 h-5 text-muted-foreground" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">{lead.company}</h1>
                        <p className="text-muted-foreground">Lead ID: {id}</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={handleConvertToDeal}
                        className="flex items-center gap-2 px-4 py-2 border border-primary text-primary rounded-lg hover:bg-primary/10 transition-colors"
                    >
                        <Target className="w-4 h-4" />
                        Convert to Deal
                    </button>
                    {isEditing ? (
                        <>
                            <button
                                onClick={() => setIsEditing(false)}
                                className="px-4 py-2 border border-input rounded-lg hover:bg-muted transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSave}
                                className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                            >
                                <Save className="w-4 h-4" />
                                Save
                            </button>
                        </>
                    ) : (
                        <button
                            onClick={() => setIsEditing(true)}
                            className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                        >
                            Edit Lead
                        </button>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                        <h3 className="text-lg font-semibold mb-4">Lead Information</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Company Name</label>
                                <input
                                    disabled={!isEditing}
                                    value={lead.company}
                                    onChange={(e) => setLead({ ...lead, company: e.target.value })}
                                    className="w-full p-2 rounded-md border border-input bg-background disabled:bg-muted disabled:opacity-70"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Contact Person</label>
                                <input
                                    disabled={!isEditing}
                                    value={lead.contact}
                                    onChange={(e) => setLead({ ...lead, contact: e.target.value })}
                                    className="w-full p-2 rounded-md border border-input bg-background disabled:bg-muted disabled:opacity-70"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Email</label>
                                <input
                                    disabled={!isEditing}
                                    value={lead.email}
                                    onChange={(e) => setLead({ ...lead, email: e.target.value })}
                                    className="w-full p-2 rounded-md border border-input bg-background disabled:bg-muted disabled:opacity-70"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Phone</label>
                                <input
                                    disabled={!isEditing}
                                    value={lead.phone}
                                    onChange={(e) => setLead({ ...lead, phone: e.target.value })}
                                    className="w-full p-2 rounded-md border border-input bg-background disabled:bg-muted disabled:opacity-70"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Source</label>
                                <select
                                    disabled={!isEditing}
                                    value={lead.source}
                                    onChange={(e) => setLead({ ...lead, source: e.target.value })}
                                    className="w-full p-2 rounded-md border border-input bg-background disabled:bg-muted disabled:opacity-70"
                                >
                                    <option>Website</option>
                                    <option>Referral</option>
                                    <option>LinkedIn</option>
                                    <option>Cold Call</option>
                                    <option>Event</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Status</label>
                                <select
                                    disabled={!isEditing}
                                    value={lead.status}
                                    onChange={(e) => setLead({ ...lead, status: e.target.value })}
                                    className="w-full p-2 rounded-md border border-input bg-background disabled:bg-muted disabled:opacity-70"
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
                                    disabled={!isEditing}
                                    value={lead.estimatedValue}
                                    onChange={(e) => setLead({ ...lead, estimatedValue: e.target.value })}
                                    className="w-full p-2 rounded-md border border-input bg-background disabled:bg-muted disabled:opacity-70"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                        <h3 className="text-lg font-semibold mb-4">Notes</h3>
                        <textarea
                            disabled={!isEditing}
                            value={lead.notes}
                            onChange={(e) => setLead({ ...lead, notes: e.target.value })}
                            className="w-full h-32 p-2 rounded-md border border-input bg-background disabled:bg-muted disabled:opacity-70 resize-none"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
