import { use } from "react";
import { DollarSign, TrendingUp, TrendingDown, Receipt } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const stats = [
    { label: "Total Revenue", value: "AED 485K", change: "+12.5%", trend: "up", icon: TrendingUp, color: "text-green-500" },
    { label: "Total Expenses", value: "AED 285K", change: "+8.2%", trend: "up", icon: TrendingDown, color: "text-red-500" },
    { label: "Net Profit", value: "AED 200K", change: "+18.3%", trend: "up", icon: DollarSign, color: "text-primary" },
    { label: "Pending Invoices", value: "12", change: "Total", trend: "neutral", icon: Receipt, color: "text-orange-500" },
];

const recentTransactions = [
    { id: "1", type: "Income", description: "Payment from Tech Corp", amount: "+45,000", date: "Today", category: "Sales" },
    { id: "2", type: "Expense", description: "Office Rent", amount: "-12,000", date: "Yesterday", category: "Operations" },
    { id: "3", type: "Income", description: "Consulting Services", amount: "+28,500", date: "2 days ago", category: "Services" },
    { id: "4", type: "Expense", description: "Software Licenses", amount: "-5,200", date: "3 days ago", category: "IT" },
];

const expensesByCategory = [
    { category: "Salaries", amount: "185,000", percentage: 65, color: "bg-blue-500" },
    { category: "Operations", amount: "45,000", percentage: 16, color: "bg-green-500" },
    { category: "Marketing", amount: "30,000", percentage: 11, color: "bg-purple-500" },
    { category: "IT", amount: "25,000", percentage: 8, color: "bg-orange-500" },
];

export default function FinanceDashboardPage({
    params,
}: {
    params: Promise<{ company_name: string }>;
}) {
    const { company_name } = use(params);
    const displayName = company_name.replace(/-/g, ' ');
    const currentMonth = new Date().toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight capitalize">{displayName} - Finance</h1>
                <p className="text-muted-foreground">Manage your financial operations and track performance.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <Card key={stat.label}>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
                                <Icon className={`h-4 w-4 ${stat.color}`} />
                            </CardHeader>
                            <CardContent>
                                <div className="flex items-center">
                                    <div className="text-2xl font-bold">{stat.value}</div>
                                    <span className={`ml-auto text-xs font-medium px-2 py-0.5 rounded-full ${stat.trend === "up" ? "text-green-600 bg-green-500/10" :
                                            stat.trend === "down" ? "text-red-600 bg-red-500/10" :
                                                "text-muted-foreground bg-muted"
                                        }`}>
                                        {stat.change}
                                    </span>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Recent Transactions</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {recentTransactions.map((transaction) => (
                                <div key={transaction.id} className="flex items-center gap-4">
                                    <div className={`h-2 w-2 rounded-full ${transaction.type === "Income" ? "bg-green-500" : "bg-red-500"
                                        }`} />
                                    <div className="flex-1">
                                        <p className="text-sm font-medium">{transaction.description}</p>
                                        <p className="text-xs text-muted-foreground">{transaction.category} • {transaction.date}</p>
                                    </div>
                                    <span className={`text-sm font-bold ${transaction.type === "Income" ? "text-green-600" : "text-red-600"
                                        }`}>
                                        {transaction.amount}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Expenses Breakdown - {currentMonth}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {expensesByCategory.map((expense) => (
                                <div key={expense.category} className="space-y-2">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="font-medium">{expense.category}</span>
                                        <span className="text-muted-foreground">AED {expense.amount}</span>
                                    </div>
                                    <div className="w-full bg-muted rounded-full h-2">
                                        <div
                                            className={`${expense.color} h-2 rounded-full`}
                                            style={{ width: `${expense.percentage}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
