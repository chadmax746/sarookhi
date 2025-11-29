"use client";

import { useState, use } from "react";
import { ArrowLeft, Save, Calendar, User } from "lucide-react";
import Link from "next/link";

const getDeal = (id: string) => {
    return {
        id,
        title: "ERP Implementation",
        company: "Tech Innovations LLC",
        contact: "Khalid Al-Mansouri",
        email: "khalid@techinnovations.ae",
        value: "125000",
        stage: "Prospecting",
        probability: 20,
        expectedCloseDate: "2025-12-31",
        notes: "Large ERP implementation for manufacturing company. Key decision maker is the CEO.",
    };
};

export default function DealDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const [deal, setDeal] = useState(getDeal(id));
    const [isEditing, setIsEditing] = useState(false);

    const handleSave = () => {
        setIsEditing(false);
        alert("Deal updated successfully!");
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link href="/admin/crm/deals" className="p-2 hover:bg-muted rounded-full transition-colors">
                        <ArrowLeft className="w-5 h-5 text-muted-foreground" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">{deal.title}</h1>
                        <p className="text-muted-foreground">{deal.company}</p>
                    </div>
                </div>
                <div className="flex gap-2">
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
                            Edit Deal
                        </button>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                        <h3 className="text-lg font-semibold mb-4">Deal Information</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Deal Title</label>
                                <input
                                    disabled={!isEditing}
                                    value={deal.title}
                                    onChange={(e) => setDeal({ ...deal, title: e.target.value })}
                                    className="w-full p-2 rounded-md border border-input bg-background disabled:bg-muted disabled:opacity-70"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Company</label>
                                <input
                                    disabled={!isEditing}
                                    value={deal.company}
                                    onChange={(e) => setDeal({ ...deal, company: e.target.value })}
                                    className="w-full p-2 rounded-md border border-input bg-background disabled:bg-muted disabled:opacity-70"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Contact Person</label>
                                <input
                                    disabled={!isEditing}
                                    value={deal.contact}
                                    onChange={(e) => setDeal({ ...deal, contact: e.target.value })}
                                    className="w-full p-2 rounded-md border border-input bg-background disabled:bg-muted disabled:opacity-70"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Email</label>
                                <input
                                    disabled={!isEditing}
                                    value={deal.email}
                                    onChange={(e) => setDeal({ ...deal, email: e.target.value })}
                                    className="w-full p-2 rounded-md border border-input bg-background disabled:bg-muted disabled:opacity-70"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Deal Value (AED)</label>
                                <input
                                    type="number"
                                    disabled={!isEditing}
                                    value={deal.value}
                                    onChange={(e) => setDeal({ ...deal, value: e.target.value })}
                                    className="w-full p-2 rounded-md border border-input bg-background disabled:bg-muted disabled:opacity-70"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Stage</label>
                                <select
                                    disabled={!isEditing}
                                    value={deal.stage}
                                    onChange={(e) => setDeal({ ...deal, stage: e.target.value })}
                                    className="w-full p-2 rounded-md border border-input bg-background disabled:bg-muted disabled:opacity-70"
                                >
                                    <option>Prospecting</option>
                                    <option>Proposal</option>
                                    <option>Negotiation</option>
                                    <option>Closed Won</option>
                                    <option>Closed Lost</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Probability (%)</label>
                                <input
                                    type="number"
                                    disabled={!isEditing}
                                    value={deal.probability}
                                    onChange={(e) => setDeal({ ...deal, probability: parseInt(e.target.value) })}
                                    className="w-full p-2 rounded-md border border-input bg-background disabled:bg-muted disabled:opacity-70"
                                    min="0"
                                    max="100"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Expected Close Date</label>
                                <input
                                    type="date"
                                    disabled={!isEditing}
                                    value={deal.expectedCloseDate}
                                    onChange={(e) => setDeal({ ...deal, expectedCloseDate: e.target.value })}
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
                            value={deal.notes}
                            onChange={(e) => setDeal({ ...deal, notes: e.target.value })}
                            className="w-full h-32 p-2 rounded-md border border-input bg-background disabled:bg-muted disabled:opacity-70 resize-none"
                        />
                    </div>

                    <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                        <h3 className="text-lg font-semibold mb-4">Quick Stats</h3>
                        <div className="space-y-3">
                            <div className="flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-primary/10">
                                    <User className="w-4 h-4 text-primary" />
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">Contact</p>
                                    <p className="text-sm font-medium">{deal.contact}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-green-500/10">
                                    <Calendar className="w-4 h-4 text-green-500" />
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">Close Date</p>
                                    <p className="text-sm font-medium">{deal.expectedCloseDate}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
