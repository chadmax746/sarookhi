"use client";

import { useState, use } from "react";
import { ArrowLeft, Save, Trash } from "lucide-react";
import Link from "next/link";

// Mock data fetcher
const getCustomer = (id: string) => {
    return {
        id,
        name: "Ahmed Al-Maktoum",
        company: "Dubai Logistics LLC",
        email: "contact@dubailogistics.ae",
        phone: "+971 50 123 4567",
        plan: "Premium Enterprise",
        status: "Active",
        renewalDate: "2025-12-01",
        address: "Business Bay, Dubai, UAE",
        notes: "Key account, requires quarterly review.",
    };
};

export default function CustomerDetailPage({ params }: { params: Promise<{ id: string }> }) {
    // Unwrap params using React.use()
    const { id } = use(params);

    const [customer, setCustomer] = useState(getCustomer(id));
    const [isEditing, setIsEditing] = useState(false);

    const handleSave = () => {
        setIsEditing(false);
        // Mock save
        alert("Changes saved successfully!");
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link
                        href="/admin/customers"
                        className="p-2 hover:bg-muted rounded-full transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5 text-muted-foreground" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">{customer.company}</h1>
                        <p className="text-muted-foreground">Customer ID: {id}</p>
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
                                Save Changes
                            </button>
                        </>
                    ) : (
                        <button
                            onClick={() => setIsEditing(true)}
                            className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                        >
                            Edit Details
                        </button>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                        <h3 className="text-lg font-semibold mb-4">Company Information</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Company Name</label>
                                <input
                                    disabled={!isEditing}
                                    value={customer.company}
                                    onChange={(e) => setCustomer({ ...customer, company: e.target.value })}
                                    className="w-full p-2 rounded-md border border-input bg-background disabled:bg-muted disabled:opacity-70"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Contact Person</label>
                                <input
                                    disabled={!isEditing}
                                    value={customer.name}
                                    onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                                    className="w-full p-2 rounded-md border border-input bg-background disabled:bg-muted disabled:opacity-70"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Email Address</label>
                                <input
                                    disabled={!isEditing}
                                    value={customer.email}
                                    onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                                    className="w-full p-2 rounded-md border border-input bg-background disabled:bg-muted disabled:opacity-70"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Phone Number</label>
                                <input
                                    disabled={!isEditing}
                                    value={customer.phone}
                                    onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                                    className="w-full p-2 rounded-md border border-input bg-background disabled:bg-muted disabled:opacity-70"
                                />
                            </div>
                            <div className="md:col-span-2 space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Address</label>
                                <input
                                    disabled={!isEditing}
                                    value={customer.address}
                                    onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                                    className="w-full p-2 rounded-md border border-input bg-background disabled:bg-muted disabled:opacity-70"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                        <h3 className="text-lg font-semibold mb-4">Subscription Details</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Current Plan</label>
                                <select
                                    disabled={!isEditing}
                                    value={customer.plan}
                                    onChange={(e) => setCustomer({ ...customer, plan: e.target.value })}
                                    className="w-full p-2 rounded-md border border-input bg-background disabled:bg-muted disabled:opacity-70"
                                >
                                    <option>Basic</option>
                                    <option>Standard</option>
                                    <option>Premium Enterprise</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Status</label>
                                <select
                                    disabled={!isEditing}
                                    value={customer.status}
                                    onChange={(e) => setCustomer({ ...customer, status: e.target.value })}
                                    className="w-full p-2 rounded-md border border-input bg-background disabled:bg-muted disabled:opacity-70"
                                >
                                    <option>Active</option>
                                    <option>Suspended</option>
                                    <option>Expired</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Renewal Date</label>
                                <input
                                    type="date"
                                    disabled={!isEditing}
                                    value={customer.renewalDate}
                                    onChange={(e) => setCustomer({ ...customer, renewalDate: e.target.value })}
                                    className="w-full p-2 rounded-md border border-input bg-background disabled:bg-muted disabled:opacity-70"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                        <h3 className="text-lg font-semibold mb-4">Internal Notes</h3>
                        <textarea
                            disabled={!isEditing}
                            value={customer.notes}
                            onChange={(e) => setCustomer({ ...customer, notes: e.target.value })}
                            className="w-full h-32 p-2 rounded-md border border-input bg-background disabled:bg-muted disabled:opacity-70 resize-none"
                        />
                    </div>

                    <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-6">
                        <h3 className="text-lg font-semibold text-red-600 mb-2">Danger Zone</h3>
                        <p className="text-sm text-muted-foreground mb-4">
                            Permanently delete this customer and all associated data.
                        </p>
                        <button className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors w-full justify-center">
                            <Trash className="w-4 h-4" />
                            Delete Customer
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
