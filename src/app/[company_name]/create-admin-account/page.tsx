"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/lib/supabase";
import { Loader2, CheckCircle } from "lucide-react";

export default function CreateAdminAccountPage({ params }: { params: Promise<{ company_name: string }> }) {
    const { company_name } = use(params);
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [verifying, setVerifying] = useState(true);
    const [isValidCompany, setIsValidCompany] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    useEffect(() => {
        const checkCompany = async () => {
            try {
                const { data, error } = await supabase
                    .from('customers')
                    .select('id')
                    .eq('company_name', company_name)
                    .single();

                if (error || !data) {
                    setIsValidCompany(false);
                } else {
                    setIsValidCompany(true);
                }
            } catch (err) {
                setIsValidCompany(false);
            } finally {
                setVerifying(false);
            }
        };

        checkCompany();
    }, [company_name]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match");
            setLoading(false);
            return;
        }

        try {
            // 1. Get company details again (safe check)
            const { data: company, error: companyError } = await supabase
                .from('customers')
                .select('id, company_name')
                .eq('company_name', company_name)
                .single();

            if (companyError || !company) {
                throw new Error("Invalid company. Please contact support.");
            }

            // 2. Sign up the user
            const { data: authData, error: authError } = await supabase.auth.signUp({
                email: formData.email,
                password: formData.password,
                options: {
                    data: {
                        full_name: formData.fullName,
                        company_id: company.id,
                        company_name: company.company_name,
                        role: 'admin'
                    }
                }
            });

            if (authError) throw authError;

            if (authData.user) {
                // 3. Create ERP Profile
                const { error: profileError } = await supabase
                    .from('erp_profiles')
                    .insert([
                        {
                            id: authData.user.id,
                            full_name: formData.fullName,
                            company_id: company.id,
                            role: 'admin'
                        }
                    ]);

                if (profileError) {
                    console.error("Error creating profile:", profileError);
                }
            }

            setSuccess(true);

            // Redirect after a short delay
            setTimeout(() => {
                router.push(`/${company_name}/login?registered=true`);
            }, 2000);

        } catch (err: any) {
            setError(err.message || "An error occurred during signup");
        } finally {
            setLoading(false);
        }
    };

    if (verifying) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
        );
    }

    if (!isValidCompany) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-4">
                <Card className="w-full max-w-md text-center p-8 border-red-200 bg-red-50">
                    <CardTitle className="text-2xl text-red-600 mb-2">403 Forbidden</CardTitle>
                    <CardDescription className="text-red-800">
                        The company "{company_name}" does not exist or you do not have permission to access this page.
                    </CardDescription>
                    <Button
                        variant="outline"
                        className="mt-6 border-red-200 hover:bg-red-100 text-red-700"
                        onClick={() => router.push('/')}
                    >
                        Return Home
                    </Button>
                </Card>
            </div>
        );
    }

    if (success) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-4">
                <Card className="w-full max-w-md text-center p-6">
                    <div className="flex justify-center mb-4">
                        <CheckCircle className="w-16 h-16 text-green-500" />
                    </div>
                    <CardTitle className="text-2xl mb-2">Account Created!</CardTitle>
                    <CardDescription>
                        Your admin account for <span className="font-semibold text-primary">{company_name}</span> has been successfully created.
                    </CardDescription>
                    <p className="mt-4 text-muted-foreground">Redirecting to login...</p>
                </Card>
            </div>
        );
    }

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
                        The Ultimate UAE ERP System. Manage your business with ease and efficiency.
                    </p>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="flex items-center justify-center p-8 bg-background">
                <div className="w-full max-w-md space-y-8">
                    <div className="text-center lg:text-left">
                        <h2 className="text-3xl font-bold tracking-tight">Create Admin Account</h2>
                        <p className="text-muted-foreground mt-2">
                            Set up the administrator account for <span className="font-semibold text-primary">{company_name}</span>.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <div className="bg-red-50 text-red-600 text-sm p-3 rounded-md border border-red-200">
                                {error}
                            </div>
                        )}

                        <div className="space-y-2">
                            <Label htmlFor="fullName">Full Name</Label>
                            <Input
                                id="fullName"
                                name="fullName"
                                placeholder="John Doe"
                                value={formData.fullName}
                                onChange={handleChange}
                                required
                                className="h-11"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="email">Work Email</Label>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="john@company.com"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="h-11"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <Input
                                id="password"
                                name="password"
                                type="password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                minLength={6}
                                className="h-11"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="confirmPassword">Confirm Password</Label>
                            <Input
                                id="confirmPassword"
                                name="confirmPassword"
                                type="password"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                                minLength={6}
                                className="h-11"
                            />
                        </div>

                        <Button type="submit" className="w-full h-11 text-base" disabled={loading}>
                            {loading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Creating Account...
                                </>
                            ) : (
                                "Create Account"
                            )}
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    );
}
