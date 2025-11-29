import { use } from "react";
import { CustomerSidebar } from "@/components/customer/CustomerSidebar";
import { CustomerHeader } from "@/components/customer/CustomerHeader";

export default function InventoryLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: Promise<{ company_name: string }>;
}) {
    const { company_name } = use(params);

    return (
        <div className="flex min-h-screen bg-background">
            <CustomerSidebar companyName={company_name} module="inventory" />
            <div className="flex-1 flex flex-col">
                <CustomerHeader companyName={company_name} />
                <main className="flex-1 p-6 overflow-auto">
                    {children}
                </main>
            </div>
        </div>
    );
}
