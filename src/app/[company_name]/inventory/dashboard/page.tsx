import { use } from "react";
import { Package, TrendingDown, AlertTriangle, ShoppingCart } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const stats = [
    { label: "Total Products", value: "342", change: "+18", icon: Package, color: "text-blue-500" },
    { label: "Low Stock Items", value: "23", change: "Alert", icon: AlertTriangle, color: "text-orange-500" },
    { label: "Out of Stock", value: "5", change: "Critical", icon: TrendingDown, color: "text-red-500" },
    { label: "Pending Orders", value: "47", change: "+12", icon: ShoppingCart, color: "text-green-500" },
];

const lowStockProducts = [
    { name: "Wireless Mouse", sku: "WM-001", current: 12, minimum: 50, supplier: "Tech Supplies" },
    { name: "USB Cable Type-C", sku: "UC-003", current: 8, minimum: 100, supplier: "Cable Pro" },
    { name: "Laptop Stand", sku: "LS-015", current: 3, minimum: 20, supplier: "Office Gear" },
];

const recentOrders = [
    { id: "ORD-1245", product: "Office Chair", quantity: 25, status: "Pending", date: "Today" },
    { id: "ORD-1244", product: "Desk Lamp", quantity: 50, status: "Shipped", date: "Yesterday" },
    { id: "ORD-1243", product: "Monitor Stand", quantity: 15, status: "Delivered", date: "2 days ago" },
];

export default function InventoryDashboardPage({
    params,
}: {
    params: Promise<{ company_name: string }>;
}) {
    const { company_name } = use(params);
    const displayName = company_name.replace(/-/g, ' ');

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight capitalize">{displayName} - Inventory</h1>
                <p className="text-muted-foreground">Manage your stock and product inventory.</p>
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
                                    <span className={`ml-auto text-xs font-medium px-2 py-0.5 rounded-full ${stat.change.includes("Alert") || stat.change.includes("Critical")
                                            ? "text-red-600 bg-red-500/10"
                                            : "text-muted-foreground bg-muted"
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
                        <CardTitle>Low Stock Alert</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {lowStockProducts.map((product) => (
                                <div key={product.sku} className="flex items-start gap-3 p-3 border border-border/40 rounded-lg">
                                    <AlertTriangle className="h-5 w-5 text-orange-500 mt-0.5" />
                                    <div className="flex-1">
                                        <p className="text-sm font-medium">{product.name}</p>
                                        <p className="text-xs text-muted-foreground">SKU: {product.sku} • {product.supplier}</p>
                                        <div className="mt-2 flex items-center gap-2 text-xs">
                                            <span className="text-red-600 font-medium">Current: {product.current}</span>
                                            <span className="text-muted-foreground">Min: {product.minimum}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Recent Orders</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {recentOrders.map((order) => (
                                <div key={order.id} className="flex items-center gap-4">
                                    <div className={`h-2 w-2 rounded-full ${order.status === "Delivered" ? "bg-green-500" :
                                            order.status === "Shipped" ? "bg-blue-500" : "bg-orange-500"
                                        }`} />
                                    <div className="flex-1">
                                        <p className="text-sm font-medium">{order.product}</p>
                                        <p className="text-xs text-muted-foreground">{order.id} • Qty: {order.quantity} • {order.date}</p>
                                    </div>
                                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${order.status === "Delivered" ? "bg-green-500/10 text-green-600" :
                                            order.status === "Shipped" ? "bg-blue-500/10 text-blue-600" :
                                                "bg-orange-500/10 text-orange-600"
                                        }`}>
                                        {order.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
