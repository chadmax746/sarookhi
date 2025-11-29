"use client";

import { Search, Plus } from "lucide-react";

const contacts = [
    {
        id: "1",
        name: "Khalid Al-Mansouri",
        company: "Tech Innovations LLC",
        email: "khalid@techinnovations.ae",
        phone: "+971 50 234 5678",
        lastContacted: "2 days ago",
    },
    {
        id: "2",
        name: "Layla Hassan",
        company: "Emirates Trading Co.",
        email: "layla@emiratestrading.ae",
        phone: "+971 50 345 6789",
        lastContacted: "5 days ago",
    },
    {
        id: "3",
        name: "Omar Abdullah",
        company: "Smart Solutions",
        email: "omar@smartsolutions.ae",
        phone: "+971 50 456 7890",
        lastContacted: "1 week ago",
    },
    {
        id: "4",
        name: "Amira Mohamed",
        company: "Future Tech Dubai",
        email: "amira@futuretech.ae",
        phone: "+971 50 567 8901",
        lastContacted: "2 weeks ago",
    },
    {
        id: "5",
        name: "Ahmed Al-Rashid",
        company: "Al-Rashid Group",
        email: "ahmed@alrashid.ae",
        phone: "+971 50 678 9012",
        lastContacted: "3 weeks ago",
    },
];

export default function ContactsPage() {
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
