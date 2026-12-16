import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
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
      <main className="container-custom pb-32 pt-40 md:pt-56">
        <h1 className="display-lg max-w-[18ch]">{t({ en: "This page doesn’t exist.", am: "ይህ ገጽ የለም።" })}</h1>
        <p className="lede mt-6">
          {t({ en: "The link may be old or mistyped.", am: "አገናኙ ያረጀ ወይም የተሳሳተ ሊሆን ይችላል።" })}
        </p>
        <Button asChild size="lg" className="mt-10">
          <Link to="/">{t({ en: "Go to the homepage", am: "ወደ መነሻ ገጽ ይሂዱ" })}</Link>
        </Button>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
