"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, Users, FileText, Settings, LogOut, Target } from "lucide-react";
import { cn } from "@/lib/utils";
import { supabase } from "@/lib/supabase";

const sidebarItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/admin" },
    { icon: Users, label: "Customers", href: "/admin/customers" },
    { icon: Target, label: "CRM", href: "/admin/crm" },
    { icon: FileText, label: "CMS", href: "/admin/cms" },
    { icon: Settings, label: "Settings", href: "/admin/settings" },
];

export function Sidebar() {
    const pathname = usePathname();
    const router = useRouter();

    const handleLogout = async () => {
        await supabase.auth.signOut();
        router.push("/");
    };

    return (
        <aside className="w-64 bg-secondary text-secondary-foreground h-screen flex flex-col border-r border-border">
            <div className="p-6 border-b border-border/10">
                <div className="flex items-center gap-2 mb-1">
                    <img src="/brand_logo.png" alt="Sarookhi Logo" className="w-8 h-8 object-contain" />
                    <h1 className="text-2xl font-bold text-primary">Sarookhi</h1>
                </div>
                <p className="text-xs text-muted-foreground">Super Admin</p>
            </div>

            <nav className="flex-1 p-4 space-y-2">
                {sidebarItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                                isActive
                                    ? "bg-primary text-primary-foreground font-medium"
                                    : "hover:bg-primary/10 hover:text-primary"
                            )}
                        >
                            <Icon className="w-5 h-5" />
                            <span>{item.label}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-border/10">
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-4 py-3 w-full rounded-lg hover:bg-red-500/10 hover:text-red-500 transition-colors"
                >
                    <LogOut className="w-5 h-5" />
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
}
