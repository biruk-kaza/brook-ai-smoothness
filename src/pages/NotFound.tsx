import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { BrookLines } from "@/components/BrookLines";

const NotFound = () => {
  const location = useLocation();
  const { t } = useLanguage();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-[var(--paper)]">
      <Navbar />
      <main id="main-content" className="container-custom pb-32 pt-36 md:pt-48">
        <div className="max-w-xl">
          <BrookLines variant="empty" className="mx-0 mb-8" />
          <p className="eyebrow tabular-nums" lang="en">404</p>
          <h1 className="display-lg mt-3 max-w-[18ch]">
            {t({ en: "This page doesn’t exist.", am: "ይህ ገጽ የለም።" })}
          </h1>
          <p className="lede mt-6">
            {t({ en: "The link may be old or mistyped.", am: "አገናኙ ያረጀ ወይም የተሳሳተ ሊሆን ይችላል።" })}
          </p>
          <Button asChild size="lg" className="mt-10">
            <Link to="/">
              <ArrowLeft strokeWidth={1.5} />
              {t({ en: "Go to the homepage", am: "ወደ መነሻ ገጽ ይሂዱ" })}
            </Link>
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
