const BASE = import.meta.env.VITE_API_BASE_URL || 'https://dummyjson.com';

const mapProduct = (p) => ({
  id: p.id,
  title: p.title,
  category: p.category,
  price: p.price,
  inStock: p.stock > 0,
  rating: p.rating,
  image: p.thumbnail,
  description: p.description,
});

export async function fetchProducts(signal) {
  const res = await fetch(`${BASE}/products?limit=50`, { signal });
  if (!res.ok) throw new Error(`Ошибка загрузки: ${res.status}`);
  const data = await res.json();
  const products = data.products.map(mapProduct);

  // Для демонстрации фильтра «Только в наличии»:
  // в датасете DummyJSON нет нулевых остатков, поэтому 2 товара помечаем как отсутствующие
  if (products[0]) products[0] = { ...products[0], inStock: false };
  if (products[1]) products[1] = { ...products[1], inStock: false };

  return products;
}

export async function fetchProductById(id, signal) {
  const res = await fetch(`${BASE}/products/${id}`, { signal });
  if (!res.ok) throw new Error(`Товар не найден (${res.status})`);
  const p = await res.json();
  return mapProduct(p);
}

export async function searchProducts(query, signal) {
  const res = await fetch(
    `${BASE}/products/search?q=${encodeURIComponent(query)}&limit=50`,
    { signal }
  );
  if (!res.ok) throw new Error(`Ошибка поиска: ${res.status}`);
  const data = await res.json();
  const products = data.products.map(mapProduct);

  // То же самое для результатов поиска — чтобы фильтр работал и там
  if (products[0]) products[0] = { ...products[0], inStock: false };
  if (products[1]) products[1] = { ...products[1], inStock: false };

  return products;
}