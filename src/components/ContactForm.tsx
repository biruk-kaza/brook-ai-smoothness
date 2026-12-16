import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useLanguage } from "@/contexts/LanguageContext";
import { toast } from "sonner";
import { Loader2, ArrowRight } from "lucide-react";
import { supabase, isSupabaseConfigured } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactValues = z.infer<typeof contactSchema>;

export const ContactForm = () => {
  const [loading, setLoading] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const navigate = useNavigate();
  const { t } = useLanguage();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
  });

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setCheckingAuth(false);
      return;
    }

    const checkAuth = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      setIsAuthenticated(!!session);
      setCheckingAuth(false);
    };

    checkAuth();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAuthenticated(!!session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const onSubmit = async (data: ContactValues) => {
    if (!isAuthenticated) {
      toast.error("Please sign in to send a message", {
        action: {
          label: "Sign In",
          onClick: () => navigate("/sign-in"),
        },
      });
      return;
    }

    setLoading(true);
    try {
      const { sendContactEmail } = await import("@/lib/email");
      const result = await sendContactEmail(data);

      if (result.success) {
        toast.success("Message sent successfully! We'll get back to you soon.");
        reset();
      } else {
        toast.error(result.error || "Failed to send message. Please try again.");
      }
    } catch (error) {
      console.error("Error sending email:", error);
      toast.error("Failed to send message. Please try again or contact us directly.");
    } finally {
      setLoading(false);
    }
  };

  const fieldDisabled = !isAuthenticated || checkingAuth;
  const errorId = (field: string) => `${field}-error`;

  const Field = ({
    id,
    label,
    error,
    children,
  }: {
    id: keyof ContactValues;
    label: string;
    error?: string;
    children: React.ReactNode;
  }) => (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-[14px] font-medium text-[var(--ink)]">
        {label}
      </Label>
      {children}
      {error && (
        <p id={errorId(id)} role="alert" className="text-sm text-[var(--error)]">
          {error}
        </p>
      )}
    </div>
  );

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-6"
      aria-describedby={!isAuthenticated && !checkingAuth ? "auth-note" : undefined}
    >
      {!isAuthenticated && !checkingAuth && (
        <p
          id="auth-note"
          className="border-l-2 border-[var(--forest)] bg-[var(--paper-2)] px-4 py-3 text-[15px] text-[var(--ink)]"
        >
          {t({
            en: "You need to be signed in to send a message.",
            am: "መልእክት ለመላክ መግባት ያስፈልግዎታል።",
          })}{" "}
          <button
            type="button"
            className="link-underline py-0.5 font-medium text-[var(--forest)]"
            onClick={() => navigate("/sign-in")}
          >
            {t({ en: "Sign in", am: "ይግቡ" })}
          </button>
        </p>
      )}

      <Field id="name" label={t({ en: "Name", am: "ስም" })} error={errors.name?.message}>
        <Input
          id="name"
          autoComplete="name"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? errorId("name") : undefined}
          {...register("name")}
          disabled={fieldDisabled}
        />
      </Field>

      <Field id="email" label={t({ en: "Email", am: "ኢሜይል" })} error={errors.email?.message}>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? errorId("email") : undefined}
          {...register("email")}
          disabled={fieldDisabled}
        />
      </Field>

      <Field id="subject" label={t({ en: "Subject", am: "ርዕሰ ጉዳይ" })} error={errors.subject?.message}>
        <Input
          id="subject"
          aria-invalid={!!errors.subject}
          aria-describedby={errors.subject ? errorId("subject") : undefined}
          {...register("subject")}
          disabled={fieldDisabled}
        />
      </Field>

      <Field id="message" label={t({ en: "Message", am: "መልእክት" })} error={errors.message?.message}>
        <Textarea
          id="message"
          className="min-h-[160px]"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? errorId("message") : undefined}
          {...register("message")}
          disabled={fieldDisabled}
        />
      </Field>

      <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={loading || fieldDisabled}>
        {loading ? (
          <>
            <Loader2 className="animate-spin" />
            {t({ en: "Sending…", am: "በመላክ ላይ…" })}
          </>
        ) : !isAuthenticated ? (
          t({ en: "Sign in to send", am: "ለመላክ ይግቡ" })
        ) : (
          <>
            {t({ en: "Send message", am: "መልእክት ይላኩ" })}
            <ArrowRight />
          </>
        )}
      </Button>
    </form>
  );
};
