import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

const NotFound = () => {
  const location = useLocation();
  const { t } = useLanguage();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container-custom pb-32 pt-36 md:pt-48">
        <p className="font-mono text-xs font-medium text-primary">404</p>
        <h1 className="display-lg mt-2 max-w-[18ch]">{t({ en: "This page doesn’t exist.", am: "ይህ ገጽ የለም።" })}</h1>
        <p className="lede mt-4">
          {t({ en: "The link may be outdated or mistyped.", am: "አገናኙ ያረጀ ወይም የተሳሳተ ሊሆን ይችላል።" })}
        </p>
        <Button asChild size="lg" className="mt-8">
          <Link to="/">
            <ArrowLeft className="size-4" />
            {t({ en: "Go to homepage", am: "ወደ መነሻ ገጽ ይሂዱ" })}
          </Link>
        </Button>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
