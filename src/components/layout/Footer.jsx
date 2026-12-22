import Container from "./Container";
import { useLanguage } from "../../hooks/useLanguage";

function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="scroll-mt-16 border-t border-slate-200 bg-white py-10"
    >
      <Container>
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <span className="text-lg font-bold text-blue-600">
            {t("brand.name")}
          </span>
          <p className="text-sm text-slate-500">
            © {year} {t("brand.name")}. {t("footer.rights")}.
          </p>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
