import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { AuthShell } from "@/components/AuthShell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLanguage } from "@/contexts/LanguageContext";
import { toast } from "sonner";
import { Loader2, ArrowRight } from "lucide-react";

const REMEMBER_ME_KEY = "auth_remember_me";

const signUpSchema = z
  .object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(6, "Password confirmation is required"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type SignUpValues = z.infer<typeof signUpSchema>;

const SignUp = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { t } = useLanguage();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
  });

  const onSubmit = async (data: SignUpValues) => {
    setLoading(true);
    try {
      const { data: authData, error } = await supabase.auth.signUp({
        email: data.email,
        password: data.password,
      });

      if (error) {
        toast.error(error.message);
      } else if (authData.user && authData.user.identities && authData.user.identities.length === 0) {
        toast.error("An account with this email already exists. Please sign in instead.");
      } else {
        toast.success("Account created successfully! Please check your email for confirmation.");
        navigate("/sign-in");
      }
    } catch {
      toast.error("An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      localStorage.setItem(REMEMBER_ME_KEY, "true");
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/`,
        },
      });
      if (error) throw error;
    } catch (error: unknown) {
      toast.error(error instanceof Error && error.message ? error.message : "Error signing up with Google");
    }
  };

  return (
    <AuthShell>
      <div className="w-full max-w-[440px] rounded-[2px] border border-[var(--hairline)] bg-[var(--paper)] p-7 sm:p-10">
        <div className="mb-8">
          <h1 className="display-md text-[var(--ink)]">
            {t({ en: "Create account", am: "መለያ ይፍጠሩ" })}
          </h1>
          <p className="mt-2 text-[15px] text-[var(--ink-2)]">
            {t({
              en: "Create an account to send inquiries and track requests.",
              am: "ጥያቄዎችን ለመላክ እና ለመከታተል መለያ ይፍጠሩ።",
            })}
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-[14px] font-medium text-[var(--ink)]">
              {t({ en: "Email", am: "ኢሜይል" })}
            </Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
              {...register("email")}
            />
            {errors.email && (
              <p id="email-error" role="alert" className="text-sm text-[var(--error)]">
                {errors.email.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-[14px] font-medium text-[var(--ink)]">
              {t({ en: "Password", am: "የይለፍ ቃል" })}
            </Label>
            <Input
              id="password"
              type="password"
              autoComplete="new-password"
              aria-invalid={!!errors.password}
              aria-describedby={errors.password ? "password-error" : undefined}
              {...register("password")}
            />
            {errors.password && (
              <p id="password-error" role="alert" className="text-sm text-[var(--error)]">
                {errors.password.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword" className="text-[14px] font-medium text-[var(--ink)]">
              {t({ en: "Confirm password", am: "የይለፍ ቃል ያረጋግጡ" })}
            </Label>
            <Input
              id="confirmPassword"
              type="password"
              autoComplete="new-password"
              aria-invalid={!!errors.confirmPassword}
              aria-describedby={errors.confirmPassword ? "confirm-error" : undefined}
              {...register("confirmPassword")}
            />
            {errors.confirmPassword && (
              <p id="confirm-error" role="alert" className="text-sm text-[var(--error)]">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          <Button className="w-full" size="lg" type="submit" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="animate-spin" />
                {t({ en: "Creating account…", am: "መለያ በመፍጠር ላይ…" })}
              </>
            ) : (
              <>
                {t({ en: "Create account", am: "መለያ ይፍጠሩ" })}
                <ArrowRight />
              </>
            )}
          </Button>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
              <span className="w-full border-t border-[var(--hairline)]" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-[var(--paper)] px-3 text-[var(--ink-3)]">
                {t({ en: "Or continue with", am: "ወይም በዚህ ይቀጥሉ" })}
              </span>
            </div>
          </div>

          <Button type="button" variant="outline" size="lg" className="w-full" onClick={handleGoogleSignIn}>
            <svg className="h-4 w-4" aria-hidden="true" viewBox="0 0 488 512">
              <path
                fill="currentColor"
                d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"
              />
            </svg>
            <span lang="en">Google</span>
          </Button>
        </form>

        <p className="mt-8 border-t border-[var(--hairline)] pt-6 text-center text-[15px] text-[var(--ink-2)]">
          {t({ en: "Already have an account?", am: "አስቀድመው መለያ አለዎት?" })}{" "}
          <Link to="/sign-in" className="link-underline font-medium text-[var(--ink)]">
            {t({ en: "Sign in", am: "ይግቡ" })}
          </Link>
        </p>
      </div>
    </AuthShell>
  );
};

export default SignUp;
