"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import {
    LayoutDashboard,
    Users,
    Target,
    Calendar,
    Phone,
    Settings,
    LogOut,
    UserCircle,
    ClipboardList,
    DollarSign,
    TrendingUp,
    Shield,
    Package
} from "lucide-react";
import { cn } from "@/lib/utils";

const crmItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/crm/dashboard" },
    { icon: Target, label: "Leads", href: "/crm/leads" },
    { icon: Users, label: "Deals", href: "/crm/deals" },
    { icon: Phone, label: "Contacts", href: "/crm/contacts" },
    { icon: Calendar, label: "Activities", href: "/crm/activities" },
];

const hrmsItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/hrms/dashboard" },
    { icon: UserCircle, label: "Employees", href: "/hrms/employees" },
    { icon: ClipboardList, label: "Attendance", href: "/hrms/attendance" },
    { icon: Calendar, label: "Leave", href: "/hrms/leave" },
    { icon: DollarSign, label: "Payroll", href: "/hrms/payroll" },
];

const financeItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/finance/dashboard" },
    { icon: DollarSign, label: "Invoices", href: "/finance/invoices" },
    { icon: ClipboardList, label: "Expenses", href: "/finance/expenses" },
    { icon: TrendingUp, label: "Revenue", href: "/finance/revenue" },
    { icon: Users, label: "Reports", href: "/finance/reports" },
];

const inventoryItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/inventory/dashboard" },
    { icon: Users, label: "Products", href: "/inventory/products" },
    { icon: ClipboardList, label: "Stock", href: "/inventory/stock" },
    { icon: Target, label: "Orders", href: "/inventory/orders" },
    { icon: Phone, label: "Suppliers", href: "/inventory/suppliers" },
];

const erpItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/erp/dashboard" },
    { icon: Package, label: "Module Settings", href: "/erp/modules" },
    { icon: Shield, label: "Roles & Permissions", href: "/erp/roles" },
    { icon: Settings, label: "General Settings", href: "/erp/settings" },
];

export function CustomerSidebar({ companyName, module = "crm" }: { companyName: string; module?: "crm" | "hrms" | "finance" | "inventory" | "erp" }) {
    const pathname = usePathname();
    const router = useRouter();

    const sidebarItems =
        module === "hrms" ? hrmsItems :
            module === "finance" ? financeItems :
                module === "inventory" ? inventoryItems :
                    module === "erp" ? erpItems :
                        crmItems;

    const handleLogout = async () => {
        await supabase.auth.signOut();
        router.push(`/${companyName}/login`);
    };

    return (
        <aside className="w-64 bg-secondary text-secondary-foreground h-screen flex flex-col border-r border-border/40">
            <div className="p-6 border-b border-border/10">
                <div className="flex items-center gap-2 mb-1">
                    <img src="/brand_logo.png" alt="Sarookhi Logo" className="w-8 h-8 object-contain" />
                    <h1 className="text-2xl font-bold text-primary">Sarookhi</h1>
                </div>
                <p className="text-xs text-muted-foreground capitalize">{companyName.replace(/-/g, ' ')}</p>
            </div>

            <nav className="flex-1 p-4 space-y-2">
                {sidebarItems.map((item) => {
                    const Icon = item.icon;
                    const fullHref = `/${companyName}${item.href}`;
                    const isActive = pathname === fullHref;

                    return (
                        <Link
                            key={item.href}
                            href={fullHref}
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

            <div className="p-4 space-y-2">
                <Link
                    href={`/${companyName}/settings`}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-muted transition-colors"
                >
                    <Settings className="w-5 h-5" />
                    <span>Settings</span>
                </Link>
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
