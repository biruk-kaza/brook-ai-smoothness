import { useState } from "react";
import { Link } from "react-router-dom";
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
import { Loader2, ArrowLeft, ArrowRight } from "lucide-react";

const forgotPasswordSchema = z.object({
  email: z.string().email("Invalid email address"),
});

type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;

const ForgotPassword = () => {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { t } = useLanguage();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordValues) => {
    setLoading(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(data.email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });

      if (error) {
        toast.error(error.message);
      } else {
        setSubmitted(true);
        toast.success("Password reset link sent! Please check your email.");
      }
    } catch {
      toast.error("An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell>
      <div className="w-full max-w-[440px] rounded-[2px] border border-[var(--hairline)] bg-[var(--paper)] p-7 sm:p-10">
        <Link
          to="/sign-in"
          className="mb-6 inline-flex min-h-11 items-center gap-2 text-sm text-[var(--ink-2)] hover:text-[var(--ink)]"
        >
          <ArrowLeft className="size-4" strokeWidth={1.5} />
          <span className="link-underline py-0.5">{t({ en: "Back to sign in", am: "ወደ መግቢያ ተመለስ" })}</span>
        </Link>

        <h1 className="display-md text-[var(--ink)]">
          {t({ en: "Reset password", am: "የይለፍ ቃል ዳግም ያስጀምሩ" })}
        </h1>
        <p className="mt-2 text-[15px] text-[var(--ink-2)]">
          {submitted
            ? t({
                en: "Check your email for a link to set a new password.",
                am: "አዲስ የይለፍ ቃል ለማዘጋጀት ኢሜይልዎን ይመልከቱ።",
              })
            : t({
                en: "Enter your email address and we will send you a password reset link.",
                am: "የኢሜይል አድራሻዎን ያስገቡ እና የይለፍ ቃል መቀየሪያ ሊንክ እንልክልዎታለን።",
              })}
        </p>

        <div className="mt-8">
          {!submitted ? (
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-[14px] font-medium text-[var(--ink)]">
                  {t({ en: "Email address", am: "የኢሜይል አድራሻ" })}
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

              <Button className="w-full" size="lg" type="submit" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="animate-spin" />
                    {t({ en: "Sending link…", am: "ሊንክ በመላክ ላይ…" })}
                  </>
                ) : (
                  <>
                    {t({ en: "Send reset link", am: "መቀየሪያ ሊንክ ላክ" })}
                    <ArrowRight />
                  </>
                )}
              </Button>
            </form>
          ) : (
            <div className="space-y-6 border-t border-[var(--hairline)] pt-6">
              <p className="text-[15px] text-[var(--ink-2)]">
                {t({
                  en: "If you do not receive the message within a few minutes, check your spam folder.",
                  am: "መልዕክቱን በጥቂት ደቂቃዎች ውስጥ ካላገኙ የስፓም አቃፊዎን ያረጋግጡ።",
                })}
              </p>
              <Button variant="outline" size="lg" className="w-full" onClick={() => setSubmitted(false)}>
                {t({ en: "Try another email", am: "ሌላ ኢሜይል ይሞክሩ" })}
              </Button>
            </div>
          )}
        </div>
      </div>
    </AuthShell>
  );
};

export default ForgotPassword;
