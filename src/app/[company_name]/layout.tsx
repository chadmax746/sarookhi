import { use } from "react";

export default function CompanyLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: Promise<{ company_name: string }>;
}) {
    const { company_name } = use(params);

    return (
        <div className="min-h-screen bg-background">
            {children}
        </div>
    );
}
