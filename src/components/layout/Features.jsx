import { Truck, RotateCcw, Headphones, Languages } from "lucide-react";
import Card from "../ui/Card";
import Container from "./Container";
import { useLanguage } from "../../hooks/useLanguage";

const features = [
  {
    id: "shipping",
    icon: Truck,
    titleKey: "features.shipping.title",
    descKey: "features.shipping.desc",
  },
  {
    id: "returns",
    icon: RotateCcw,
    titleKey: "features.returns.title",
    descKey: "features.returns.desc",
  },
  {
    id: "support",
    icon: Headphones,
    titleKey: "features.support.title",
    descKey: "features.support.desc",
  },
  {
    id: "language",
    icon: Languages,
    titleKey: "features.language.title",
    descKey: "features.language.desc",
  },
];

function Features() {
  const { t } = useLanguage();

  return (
    <section id="features" className="scroll-mt-16 py-16 sm:py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {t("features.title")}
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            {t("features.subtitle")}
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ id, icon: Icon, titleKey, descKey }) => (
            <Card key={id}>
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                {t(titleKey)}
              </h3>
              <p className="mt-2 text-slate-600">{t(descKey)}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Features;
