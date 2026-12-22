import Container from "./Container";
import ProductCard from "../ui/ProductCard";
import Button from "../ui/Button";
import { useProducts } from "../../hooks/useProducts";
import { useLanguage } from "../../hooks/useLanguage";

const FEATURED_COUNT = 4;

function ProductSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-slate-200 bg-white p-6">
      <div className="h-40 rounded-xl bg-slate-100" />
      <div className="mt-4 h-3 w-1/3 rounded bg-slate-100" />
      <div className="mt-3 h-5 w-3/4 rounded bg-slate-100" />
      <div className="mt-6 h-8 rounded bg-slate-100" />
    </div>
  );
}

function FeaturedProducts() {
  const { t } = useLanguage();
  const { products, status, retry } = useProducts(FEATURED_COUNT);

  return (
    <section id="products" className="scroll-mt-16 py-16 sm:py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {t("products.featured.title")}
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            {t("products.featured.subtitle")}
          </p>
        </div>

        {status === "error" ? (
          <div className="mt-12 text-center" role="alert">
            <p className="text-slate-600">{t("products.error")}</p>
            <Button className="mt-4" onClick={retry}>
              {t("products.retry")}
            </Button>
          </div>
        ) : (
          <div
            className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
            aria-busy={status === "loading"}
          >
            {status === "loading"
              ? Array.from({ length: FEATURED_COUNT }, (_, i) => (
                  <ProductSkeleton key={i} />
                ))
              : products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
          </div>
        )}
      </Container>
    </section>
  );
}

export default FeaturedProducts;
