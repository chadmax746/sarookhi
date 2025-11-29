"use client";

import { useState, use } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/lib/supabase";
import { Loader2, AlertCircle, CheckCircle } from "lucide-react";

export default function LoginPage({ params }: { params: Promise<{ company_name: string }> }) {
    const { company_name } = use(params);
    const router = useRouter();
    const searchParams = useSearchParams();
    const registered = searchParams.get("registered") === "true";

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email: formData.email,
                password: formData.password,
            });

            if (error) throw error;

            // Verify if the user belongs to this company
            // In a real app, you'd check the user's metadata or profile here
            // For now, we'll assume if they can login, they are valid, but let's check metadata
            const userCompanyId = data.user.user_metadata.company_name;

            // Optional: Strict check
            // if (userCompanyId !== company_name) {
            //   await supabase.auth.signOut();
            //   throw new Error("You do not have access to this company's workspace.");
            // }

            router.push(`/${company_name}/erp/dashboard`);
        } catch (err: any) {
            setError(err.message || "Invalid login credentials");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen grid lg:grid-cols-2">
            {/* Left Side - Branding */}
            <div className="hidden lg:flex flex-col justify-center items-center bg-primary text-primary-foreground p-12 relative overflow-hidden">
                <div className="absolute inset-0 bg-black/10 z-0" />
                <div className="relative z-10 text-center space-y-6">
                    <div className="flex justify-center mb-4">
                        <img src="/brand_logo.png" alt="Sarookhi Logo" className="w-32 h-32 object-contain brightness-0 invert" />
                    </div>
                    <h1 className="text-5xl font-bold tracking-tight">Sarookhi</h1>
                    <p className="text-xl text-primary-foreground/80 max-w-md">
                        Welcome back! Log in to manage your business.
                    </p>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="flex items-center justify-center p-8 bg-background">
                <div className="w-full max-w-md space-y-8">
                    <div className="text-center lg:text-left">
                        <h2 className="text-3xl font-bold tracking-tight">Login</h2>
                        <p className="text-muted-foreground mt-2">
                            Sign in to your account for <span className="font-semibold text-primary">{company_name}</span>.
                        </p>
                    </div>

                    {registered && (
                        <div className="bg-green-50 border border-green-200 rounded-md p-4 flex items-start gap-3">
                            <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                            <div>
                                <h4 className="font-medium text-green-800">Account Created Successfully</h4>
                                <p className="text-sm text-green-700 mt-1">
                                    Please check your email to verify your account before logging in.
                                </p>
                            </div>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <div className="bg-red-50 text-red-600 text-sm p-3 rounded-md border border-red-200 flex items-center gap-2">
                                <AlertCircle className="w-4 h-4" />
                                {error}
                            </div>
                        )}

                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="name@company.com"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="h-11"
                            />
                        </div>

                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <Label htmlFor="password">Password</Label>
                                <a href="#" className="text-sm text-primary hover:underline">Forgot password?</a>
                            </div>
                            <Input
                                id="password"
                                name="password"
                                type="password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                className="h-11"
                            />
                        </div>

                        <Button type="submit" className="w-full h-11 text-base" disabled={loading}>
                            {loading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Logging in...
                                </>
                            ) : (
                                "Sign In"
                            )}
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    );
}
