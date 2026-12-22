import { useEffect, useMemo, useState } from "react";
import Product from "./Product";

const PRODUCTS_URL = "https://dummyjson.com/products";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const loadProducts = async () => {
      setIsLoading(true);
      setError("");

      try {
        const response = await fetch(PRODUCTS_URL, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Could not load products (HTTP ${response.status}).`);
        }

        const data = await response.json();
        if (!Array.isArray(data.products)) {
          throw new Error("The product service returned an invalid response.");
        }

        setProducts(data.products);
      } catch (fetchError) {
        if (!controller.signal.aborted) {
          setError(
            fetchError instanceof Error
              ? fetchError.message
              : "An unexpected error occurred while loading products.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    void loadProducts();
    return () => controller.abort();
  }, [retryCount]);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) {
      return products;
    }

    return products.filter((product) =>
      [product.title, product.brand, product.category].some(
        (value) => typeof value === "string" && value.toLowerCase().includes(query),
      ),
    );
  }, [products, search]);

  return (
    <section className="catalog" aria-labelledby="catalog-title">
      <div className="catalog__heading">
        <div>
          <p className="catalog__eyebrow">Curated for everyday living</p>
          <h1 id="catalog-title">Explore products</h1>
          <p className="catalog__intro">
            Find something useful from our latest collection.
          </p>
        </div>
        <label className="catalog__search">
          <span>Search products</span>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by name, brand, or category"
          />
        </label>
      </div>

      {isLoading ? (
        <p className="catalog__message" role="status">
          Loading products…
        </p>
      ) : error ? (
        <div className="catalog__message catalog__message--error" role="alert">
          <p>{error}</p>
          <button type="button" onClick={() => setRetryCount((count) => count + 1)}>
            Try again
          </button>
        </div>
      ) : filteredProducts.length === 0 ? (
        <p className="catalog__message" role="status">
          {products.length === 0
            ? "No products are available right now."
            : "No products match your search."}
        </p>
      ) : (
        <>
          <p className="catalog__count" role="status" aria-live="polite">
            {filteredProducts.length}{" "}
            {filteredProducts.length === 1 ? "product" : "products"}
          </p>
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <Product key={product.id} {...product} />
            ))}
          </div>
        </>
      )}
    </section>
  );
};

export default ProductList;
