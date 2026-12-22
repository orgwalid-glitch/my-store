const BASE_URL = "https://dummyjson.com";

export async function fetchProducts({ limit = 8, signal } = {}) {
  const response = await fetch(
    `${BASE_URL}/products/category/mobile-accessories?limit=${limit}`,
    { signal },
  );

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  const data = await response.json();

  return data.products.map((item) => ({
    id: item.id,
    name: item.title,
    category: item.category,
    price: item.price,
    image: item.thumbnail,
  }));
}
