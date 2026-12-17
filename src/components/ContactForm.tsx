import React, { useState } from "react";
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

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  subject: z.string().min(4, "Subject must be at least 4 characters"),
  message: z.string().min(10, "Please share at least 10 characters about your project"),
});

type ContactValues = z.infer<typeof contactSchema>;

export const ContactForm = () => {
  const [loading, setLoading] = useState(false);
  const { t } = useLanguage();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactValues) => {
    setLoading(true);
    try {
      const { sendContactEmail } = await import("@/lib/email");
      const result = await sendContactEmail(data);

      if (result.success) {
        toast.success(
          t({
            en: "Message sent. We will reply within one working day.",
            am: "መልእክትዎ ተልኳል። በአንድ የስራ ቀን ውስጥ እንመልሳለን።",
          })
        );
        reset();
      } else {
        toast.error(result.error || "Failed to send message. Please try again.");
      }
    } catch (error) {
      console.error("Error sending email:", error);
      toast.error("Failed to send message. Please try again or reach us directly via email.");
    } finally {
      setLoading(false);
    }
  };

  const errorId = (field: string) => `${field}-error`;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="studio-card space-y-5 p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">{t({ en: "Name", am: "ስም" })}</Label>
          <Input
            id="name"
            placeholder="Abebe Kebede"
            autoComplete="name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? errorId("name") : undefined}
            {...register("name")}
          />
          {errors.name && (
            <p id={errorId("name")} role="alert" className="text-xs text-destructive">
              {errors.name.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">{t({ en: "Email", am: "ኢሜይል" })}</Label>
          <Input
            id="email"
            type="email"
            placeholder="you@company.com"
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? errorId("email") : undefined}
            {...register("email")}
          />
          {errors.email && (
            <p id={errorId("email")} role="alert" className="text-xs text-destructive">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="subject">{t({ en: "Project or Subject", am: "ርዕሰ ጉዳይ" })}</Label>
        <Input
          id="subject"
          placeholder={t({ en: "Workflow automation, web app, or advisory", am: "የስራ ፍሰት አውቶሜሽን፣ የድር መተግበሪያ ወይም ምክክር" })}
          aria-invalid={!!errors.subject}
          aria-describedby={errors.subject ? errorId("subject") : undefined}
          {...register("subject")}
        />
        {errors.subject && (
          <p id={errorId("subject")} role="alert" className="text-xs text-destructive">
            {errors.subject.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">{t({ en: "Message", am: "መልእክት" })}</Label>
        <Textarea
          id="message"
          placeholder={t({
            en: "Tell us what you want to automate or build, your timeline, and any tools you currently use...",
            am: "ምን ማሳለጥ ወይም መገንባት እንደሚፈልጉ፣ የጊዜ ሰሌዳዎን እና የሚጠቀሙባቸውን መሳሪያዎች ይንገሩን...",
          })}
          className="min-h-[150px]"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? errorId("message") : undefined}
          {...register("message")}
        />
        {errors.message && (
          <p id={errorId("message")} role="alert" className="text-xs text-destructive">
            {errors.message.message}
          </p>
        )}
      </div>

      <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={loading}>
        {loading ? (
          <>
            <Loader2 className="animate-spin" />
            {t({ en: "Sending…", am: "በመላክ ላይ…" })}
          </>
        ) : (
          <>
            {t({ en: "Send message", am: "መልእክት ይላኩ" })}
            <ArrowRight className="size-4" />
          </>
        )}
      </Button>
    </form>
  );
};
