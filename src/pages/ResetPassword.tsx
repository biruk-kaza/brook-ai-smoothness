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
import { useLanguage } from "@/contexts/LanguageContext";
import { toast } from "sonner";
import { Loader2, ArrowRight } from "lucide-react";

const resetPasswordSchema = z
  .object({
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(6, "Password must be at least 6 characters"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type ResetPasswordValues = z.infer<typeof resetPasswordSchema>;

const ResetPassword = () => {
  const [loading, setLoading] = useState(false);
  const [verifying, setVerifying] = useState(true);
  const [isValidSession, setIsValidSession] = useState(false);
  const navigate = useNavigate();
  const { t } = useLanguage();

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === "PASSWORD_RECOVERY" || (event === "SIGNED_IN" && session)) {
        setIsValidSession(true);
        setVerifying(false);
      }
    });

    const checkExistingSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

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
        timeoutId = setTimeout(() => {
          if (!window.location.hash.includes("type=recovery")) {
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

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordValues>({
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
    } catch {
      toast.error("An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  if (verifying || !isValidSession) {
    return (
      <AuthShell>
        <div className="w-full max-w-[440px] rounded-[2px] border border-[var(--hairline)] bg-[var(--paper)] p-10 text-center" role="status">
          <Loader2 className="mx-auto mb-4 h-6 w-6 animate-spin text-[var(--forest)]" />
          <p className="text-[15px] text-[var(--ink-2)]">
            {t({ en: "Verifying reset link…", am: "መቀየሪያ ሊንኩን በማረጋገጥ ላይ…" })}
          </p>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell>
      <div className="w-full max-w-[440px] rounded-[2px] border border-[var(--hairline)] bg-[var(--paper)] p-7 sm:p-10">
        <div className="mb-8">
          <h1 className="display-md text-[var(--ink)]">
            {t({ en: "Set new password", am: "አዲስ የይለፍ ቃል ያዘጋጁ" })}
          </h1>
          <p className="mt-2 text-[15px] text-[var(--ink-2)]">
            {t({ en: "Enter a new password for your account.", am: "ለመለያዎ አዲስ የይለፍ ቃል ያስገቡ።" })}
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="password" className="text-[14px] font-medium text-[var(--ink)]">
              {t({ en: "New password", am: "አዲስ የይለፍ ቃል" })}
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
              {t({ en: "Confirm new password", am: "አዲሱን የይለፍ ቃል ያረጋግጡ" })}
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
                {t({ en: "Updating password…", am: "በማዘመን ላይ…" })}
              </>
            ) : (
              <>
                {t({ en: "Update password", am: "የይለፍ ቃል አዘምን" })}
                <ArrowRight />
              </>
            )}
          </Button>
        </form>
      </div>
    </AuthShell>
  );
};

export default ResetPassword;
