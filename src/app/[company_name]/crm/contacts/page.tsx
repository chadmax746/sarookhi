"use client";

import { use } from "react";
import { Search, Plus } from "lucide-react";

const contacts = [
    { id: "1", name: "Hassan Ahmed", company: "ABC Trading LLC", email: "hassan@abc.ae", phone: "+971 50 111 2222", lastContacted: "2 days ago" },
    { id: "2", name: "Fatima Ali", company: "XYZ Enterprises", email: "fatima@xyz.ae", phone: "+971 50 222 3333", lastContacted: "1 week ago" },
    { id: "3", name: "Mohammed Khalid", company: "DEF Industries", email: "mkhalid@def.ae", phone: "+971 50 333 4444", lastContacted: "3 days ago" },
];

export default function CustomerContactsPage({
    params,
}: {
    params: Promise<{ company_name: string }>;
}) {
    const { company_name } = use(params);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Contacts</h1>
                    <p className="text-muted-foreground">Your business contact directory.</p>
                </div>
                <button className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors">
                    <Plus className="w-4 h-4" />
                    Add Contact
                </button>
            </div>

            <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
                <div className="p-4 border-b border-border">
                    <div className="relative max-w-sm">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <input
                            type="search"
                            placeholder="Search contacts..."
                            className="pl-9 h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
                    {contacts.map((contact) => (
                        <div key={contact.id} className="p-4 border border-border rounded-lg hover:shadow-md transition-shadow">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                                    {contact.name.charAt(0)}
                                </div>
                                <div>
                                    <h3 className="font-medium text-foreground">{contact.name}</h3>
                                    <p className="text-xs text-muted-foreground">{contact.company}</p>
                                </div>
                            </div>
                            <div className="space-y-1 text-sm">
                                <p className="text-muted-foreground truncate">{contact.email}</p>
                                <p className="text-muted-foreground">{contact.phone}</p>
                            </div>
                            <div className="mt-3 pt-3 border-t border-border text-xs text-muted-foreground">
                                Last contacted: {contact.lastContacted}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
