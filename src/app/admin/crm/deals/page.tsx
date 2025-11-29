"use client";

import { useState } from "react";
import { Plus, DollarSign } from "lucide-react";
import Link from "next/link";

type Deal = {
    id: string;
    title: string;
    company: string;
    value: string;
    stage: string;
    probability: number;
};

const initialDeals: Deal[] = [
    { id: "1", title: "ERP Implementation", company: "Tech Innovations", value: "125,000", stage: "Prospecting", probability: 20 },
    { id: "2", title: "CRM System", company: "Emirates Trading", value: "78,000", stage: "Proposal", probability: 50 },
    { id: "3", title: "HRMS Solution", company: "Smart Solutions", value: "95,000", stage: "Negotiation", probability: 75 },
    { id: "4", title: "Inventory Management", company: "Dubai Warehouses", value: "145,000", stage: "Negotiation", probability: 80 },
    { id: "5", title: "Finance Module", company: "Al-Rashid Group", value: "210,000", stage: "Closed Won", probability: 100 },
];

const stages = ["Prospecting", "Proposal", "Negotiation", "Closed Won", "Closed Lost"];
const stageColors: Record<string, string> = {
    "Prospecting": "border-blue-500",
    "Proposal": "border-yellow-500",
    "Negotiation": "border-orange-500",
    "Closed Won": "border-green-500",
    "Closed Lost": "border-red-500",
};

export default function DealsPage() {
    const [deals, setDeals] = useState(initialDeals);

    const getDealsByStage = (stage: string) => deals.filter(d => d.stage === stage);
    const getStageValue = (stage: string) => {
        const stageDeals = getDealsByStage(stage);
        return stageDeals.reduce((sum, deal) => sum + parseInt(deal.value.replace(/,/g, '')), 0);
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Deals Pipeline</h1>
                    <p className="text-muted-foreground">Track your deals through the sales process.</p>
                </div>
                <button className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors">
                    <Plus className="w-4 h-4" />
                    New Deal
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 overflow-x-auto pb-4">
                {stages.map((stage) => {
                    const stageDeals = getDealsByStage(stage);
                    const stageValue = getStageValue(stage);

                    return (
                        <div key={stage} className="min-w-[280px]">
                            <div className="mb-3">
                                <div className="flex items-center justify-between mb-1">
                                    <h3 className="font-semibold">{stage}</h3>
                                    <span className="text-xs text-muted-foreground">{stageDeals.length}</span>
                                </div>
                                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                    <DollarSign className="w-3 h-3" />
                                    <span>AED {stageValue.toLocaleString()}</span>
                                </div>
                            </div>

                            <div className={`space-y-3 border-t-2 ${stageColors[stage]} pt-3`}>
                                {stageDeals.map((deal) => (
                                    <Link
                                        key={deal.id}
                                        href={`/admin/crm/deals/${deal.id}`}
                                        className="block p-4 bg-card border border-border rounded-lg shadow-sm hover:shadow-md transition-shadow"
                                    >
                                        <h4 className="font-medium text-foreground mb-1">{deal.title}</h4>
                                        <p className="text-xs text-muted-foreground mb-2">{deal.company}</p>
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm font-semibold text-primary">AED {deal.value}</span>
                                            <span className="text-xs text-muted-foreground">{deal.probability}%</span>
                                        </div>
                                    </Link>
                                ))}

                                {stageDeals.length === 0 && (
                                    <div className="p-4 border border-dashed border-border rounded-lg text-center text-xs text-muted-foreground">
                                        No deals
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
