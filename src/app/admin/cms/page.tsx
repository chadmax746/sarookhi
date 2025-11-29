"use client";

import { useState } from "react";
import { Save, Image as ImageIcon, Plus, Trash } from "lucide-react";

export default function CMSPage() {
    const [hero, setHero] = useState({
        title: "The #1 ERP System for UAE Businesses",
        subtitle: "Streamline your operations with our comprehensive suite of tools designed for the Middle East market.",
        ctaText: "Get Started",
        ctaLink: "/signup",
    });

    const [features, setFeatures] = useState([
        { id: 1, title: "HR Management", description: "Complete HRMS solution compliant with UAE labor laws." },
        { id: 2, title: "VAT & Tax", description: "Automated VAT calculations and FTA compliant reporting." },
        { id: 3, title: "Inventory Control", description: "Real-time tracking across multiple warehouses." },
    ]);

    const handleSave = () => {
        // Mock save
        alert("Landing page content updated successfully!");
    };

    const addFeature = () => {
        const newId = Math.max(...features.map(f => f.id)) + 1;
        setFeatures([...features, { id: newId, title: "New Feature", description: "Feature description" }]);
    };

    const removeFeature = (id: number) => {
        setFeatures(features.filter(f => f.id !== id));
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Landing Page CMS</h1>
                    <p className="text-muted-foreground">Manage the content of your public landing page.</p>
                </div>
                <button
                    onClick={handleSave}
                    className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                >
                    <Save className="w-4 h-4" />
                    Publish Changes
                </button>
            </div>

            <div className="grid gap-6">
                <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                    <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                        <ImageIcon className="w-5 h-5 text-primary" />
                        Hero Section
                    </h2>
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-muted-foreground">Main Title</label>
                            <input
                                value={hero.title}
                                onChange={(e) => setHero({ ...hero, title: e.target.value })}
                                className="w-full p-2 rounded-md border border-input bg-background"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-muted-foreground">Subtitle</label>
                            <textarea
                                value={hero.subtitle}
                                onChange={(e) => setHero({ ...hero, subtitle: e.target.value })}
                                className="w-full p-2 rounded-md border border-input bg-background h-24 resize-none"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">CTA Text</label>
                                <input
                                    value={hero.ctaText}
                                    onChange={(e) => setHero({ ...hero, ctaText: e.target.value })}
                                    className="w-full p-2 rounded-md border border-input bg-background"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">CTA Link</label>
                                <input
                                    value={hero.ctaLink}
                                    onChange={(e) => setHero({ ...hero, ctaLink: e.target.value })}
                                    className="w-full p-2 rounded-md border border-input bg-background"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-semibold">Features Section</h2>
                        <button
                            onClick={addFeature}
                            className="flex items-center gap-2 px-3 py-1.5 text-sm border border-input rounded-md hover:bg-muted transition-colors"
                        >
                            <Plus className="w-4 h-4" />
                            Add Feature
                        </button>
                    </div>

                    <div className="space-y-4">
                        {features.map((feature) => (
                            <div key={feature.id} className="p-4 border border-border rounded-lg bg-muted/30 relative group">
                                <button
                                    onClick={() => removeFeature(feature.id)}
                                    className="absolute top-2 right-2 p-1 text-muted-foreground hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <Trash className="w-4 h-4" />
                                </button>
                                <div className="grid gap-4 md:grid-cols-2 pr-8">
                                    <div className="space-y-2">
                                        <label className="text-xs font-medium text-muted-foreground">Feature Title</label>
                                        <input
                                            value={feature.title}
                                            onChange={(e) => {
                                                const newFeatures = features.map(f => f.id === feature.id ? { ...f, title: e.target.value } : f);
                                                setFeatures(newFeatures);
                                            }}
                                            className="w-full p-2 rounded-md border border-input bg-background"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-medium text-muted-foreground">Description</label>
                                        <input
                                            value={feature.description}
                                            onChange={(e) => {
                                                const newFeatures = features.map(f => f.id === feature.id ? { ...f, description: e.target.value } : f);
                                                setFeatures(newFeatures);
                                            }}
                                            className="w-full p-2 rounded-md border border-input bg-background"
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
