import { MessageCircle, Mail, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { useCopy, whatsappLink } from "@/hooks/useSiteCopy";

/**
 * Refined pill quick-contact menu anchored bottom-left so it never collides
 * with the n8n chatbot toggle (bottom-right). Closes on Escape and outside click.
 */
export const FloatingCTA = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { c, plain } = useCopy();
  const { pathname } = useLocation();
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

  if (pathname.startsWith("/admin")) return null;

  const item =
    "flex h-10 items-center gap-2.5 rounded-full border border-border bg-card/95 px-4 text-xs font-medium text-foreground shadow-sm backdrop-blur-md transition-colors hover:border-primary/40 hover:bg-accent";

  return (
    <div ref={ref} className="fixed bottom-5 left-5 z-40 hidden flex-col items-start gap-2 md:flex">
      {isOpen && (
        <div id="quick-contact" className="flex flex-col items-start gap-2">
          <a href={whatsappLink(plain("site.whatsapp"))} target="_blank" rel="noreferrer" className={item}>
            <MessageCircle className="size-3.5 text-primary" aria-hidden="true" />
            WhatsApp
          </a>
          <Link to="/contact" className={item} onClick={() => setIsOpen(false)}>
            <Mail className="size-3.5 text-primary" aria-hidden="true" />
            {c("float.message")}
          </Link>
        </div>
      )}
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-expanded={isOpen}
        aria-controls="quick-contact"
        className="flex h-10 items-center gap-2 rounded-full border border-border bg-card/95 px-4 text-xs font-medium text-foreground shadow-sm backdrop-blur-md transition-colors hover:border-primary/40 hover:bg-accent"
      >
        {isOpen ? (
          <X className="size-3.5 text-muted-foreground" aria-hidden="true" />
        ) : (
          <span className="relative flex size-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
        )}
        {isOpen ? c("float.close") : c("float.open")}
      </button>
    </div>
  );
};
