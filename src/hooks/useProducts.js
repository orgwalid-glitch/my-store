import { useCallback, useEffect, useState } from "react";
import { fetchProducts } from "../services/productsApi";

export function useProducts(limit = 8) {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    fetchProducts({ limit, signal: controller.signal })
      .then((data) => {
        setProducts(data);
        setStatus("success");
      })
      .catch((error) => {
        if (error.name !== "AbortError") setStatus("error");
      });

    return () => controller.abort();
  }, [limit, attempt]);

  const retry = useCallback(() => {
    setStatus("loading");
    setAttempt((n) => n + 1);
  }, []);

  return { products, status, retry };
}
