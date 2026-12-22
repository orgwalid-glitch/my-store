import { ArrowRight, Sparkles } from "lucide-react";
import Button from "../ui/Button";
import Container from "./Container";
import { useLanguage } from "../../hooks/useLanguage";

function Hero() {
  const { t } = useLanguage();

  return (
    <section className="bg-gradient-to-b from-blue-50 to-white py-16 sm:py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-1.5 text-sm font-medium text-blue-700">
            <Sparkles className="h-4 w-4" />
            {t("hero.badge")}
          </span>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            {t("hero.title")}
          </h1>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            {t("hero.subtitle")}
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button size="lg" className="w-full sm:w-auto">
              {t("hero.cta")}
              <ArrowRight className="h-5 w-5 rtl:rotate-180" />
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              {t("hero.secondary")}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Hero;
