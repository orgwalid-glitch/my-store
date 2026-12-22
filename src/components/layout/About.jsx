import Container from "./Container";
import { useLanguage } from "../../hooks/useLanguage";

function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="scroll-mt-16 bg-slate-50 py-16 sm:py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {t("about.title")}
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            {t("about.desc")}
          </p>
        </div>
      </Container>
    </section>
  );
}

export default About;
