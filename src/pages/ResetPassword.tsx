
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { AuthShell } from "@/components/AuthShell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

const resetPasswordSchema = z.object({
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(6, "Password must be at least 6 characters"),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
});

type ResetPasswordValues = z.infer<typeof resetPasswordSchema>;

const ResetPassword = () => {
    const [loading, setLoading] = useState(false);
    const [verifying, setVerifying] = useState(true);
    const [isValidSession, setIsValidSession] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        let timeoutId: NodeJS.Timeout;

        // Listen for the PASSWORD_RECOVERY event from the reset link
        const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
            console.log("Auth event:", event);

            if (event === "PASSWORD_RECOVERY") {
                setIsValidSession(true);
                setVerifying(false);
            } else if (event === "SIGNED_IN" && session) {
                const hashParams = new URLSearchParams(window.location.hash.substring(1));
                const type = hashParams.get("type");

                if (type === "recovery") {
                    setIsValidSession(true);
                    setVerifying(false);
                } else {
                    setIsValidSession(true);
                    setVerifying(false);
                }
            }
        });

        // Also check if we already have a valid session
        const checkExistingSession = async () => {
            const { data: { session } } = await supabase.auth.getSession();

            const hashParams = new URLSearchParams(window.location.hash.substring(1));
            const type = hashParams.get("type");
            const accessToken = hashParams.get("access_token");

            if (accessToken && type === "recovery") {
                return;
            }

            if (session) {
                setIsValidSession(true);
                setVerifying(false);
            } else {
                // No session and no recovery token - wait a bit to allow auth to initialize
                timeoutId = setTimeout(() => {
                    // Check logic inside verify step or simply rely on the state not flipping
                    if (!window.location.hash.includes('type=recovery')) {
                        toast.error("Invalid or expired reset link. Please request a new one.");
                        navigate("/forgot-password");
                    }
                }, 2000);
            }
        };

        checkExistingSession();

        return () => {
            subscription.unsubscribe();
            if (timeoutId) clearTimeout(timeoutId);
        };
    }, [navigate]);

    const { register, handleSubmit, formState: { errors } } = useForm<ResetPasswordValues>({
        resolver: zodResolver(resetPasswordSchema),
    });

    const onSubmit = async (data: ResetPasswordValues) => {
        setLoading(true);
        try {
            const { error } = await supabase.auth.updateUser({
                password: data.password,
            });

            if (error) {
                toast.error(error.message);
            } else {
                toast.success("Password reset successful! You can now sign in with your new password.");
                await supabase.auth.signOut();
                navigate("/sign-in");
            }
        } catch (error) {
            toast.error("An unexpected error occurred");
        } finally {
            setLoading(false);
        }
    };

    if (verifying) {
        return (
            <AuthShell>
                <div className="text-center">
                    <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto mb-4" />
                    <p className="text-muted-foreground">Verifying reset link...</p>
                </div>
            </AuthShell>
        );
    }

    if (!isValidSession) {
        return (
            <AuthShell>
                <div className="text-center">
                    <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto mb-4" />
                    <p className="text-muted-foreground">Verifying reset link...</p>
                </div>
            </AuthShell>
        );
    }

    return (
        <AuthShell>
            <Card className="studio-card w-full max-w-md shadow-sm">
                <CardHeader className="space-y-1">
                    <CardTitle className="text-center text-2xl font-semibold tracking-tight">Reset Password</CardTitle>
                    <CardDescription className="text-center">
                        Enter a new password for your account
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="password">New Password</Label>
                            <Input
                                id="password"
                                type="password"
                                {...register("password")}
                            />
                            {errors.password && (
                                <p className="text-sm text-destructive">{errors.password.message}</p>
                            )}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="confirmPassword">Confirm New Password</Label>
                            <Input
                                id="confirmPassword"
                                type="password"
                                {...register("confirmPassword")}
                            />
                            {errors.confirmPassword && (
                                <p className="text-sm text-destructive">{errors.confirmPassword.message}</p>
                            )}
                        </div>
                        <Button className="w-full" type="submit" disabled={loading}>
                            {loading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Updating Password...
                                </>
                            ) : (
                                "Reset Password"
                            )}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </AuthShell>
    );
};

export default ResetPassword;
