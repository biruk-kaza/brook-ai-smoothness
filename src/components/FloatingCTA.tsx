import { MessageCircle, Mail, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

/**
 * Quick-contact menu. Anchored bottom-left so it never collides with the
 * chatbot toggle (bottom-right). Closes on Escape and outside click.
 */
export const FloatingCTA = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setIsOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [isOpen]);

  const item =
    "flex h-11 items-center gap-3 rounded-sm border border-border bg-card px-4 text-sm transition-colors hover:bg-accent";

  return (
    <div ref={ref} className="fixed bottom-5 left-5 z-40 hidden flex-col items-start gap-2 md:flex">
      {isOpen && (
        <div id="quick-contact" className="flex flex-col items-start gap-2">
          <a href="https://wa.me/251949977197" target="_blank" rel="noreferrer" className={item}>
            <MessageCircle className="size-4" aria-hidden="true" />
            WhatsApp
          </a>
          <Link to="/contact" className={item} onClick={() => setIsOpen(false)}>
            <Mail className="size-4" aria-hidden="true" />
            {t({ en: "Email us", am: "ኢሜይል ያድርጉልን" })}
          </Link>
        </div>
      )}
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-expanded={isOpen}
        aria-controls="quick-contact"
        className="flex h-11 items-center gap-2 rounded-sm border border-border bg-card px-4 text-sm transition-colors hover:bg-accent"
      >
        {isOpen ? <X className="size-4" aria-hidden="true" /> : <MessageCircle className="size-4" aria-hidden="true" />}
        {isOpen ? t({ en: "Close", am: "ዝጋ" }) : t({ en: "Quick contact", am: "ፈጣን ግንኙነት" })}
      </button>
    </div>
  );
};
