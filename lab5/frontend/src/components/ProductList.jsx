import { useEffect, useMemo, useState } from "react";
import Product from "./Product";

const PRODUCTS_URL = "https://dummyjson.com/products";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sortOrder, setSortOrder] = useState("featured");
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

  const categories = useMemo(
    () =>
      [...new Set(products.map((product) => product.category).filter(Boolean))].sort(
        (first, second) => first.localeCompare(second),
      ),
    [products],
  );

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    const matches = products.filter((product) => {
      const matchesQuery =
        !query ||
        [product.title, product.brand, product.category].some(
          (value) =>
            typeof value === "string" && value.toLowerCase().includes(query),
        );
      return matchesQuery && (!category || product.category === category);
    });

    if (sortOrder === "title") {
      return matches.sort((first, second) =>
        first.title.localeCompare(second.title),
      );
    }

    if (sortOrder === "price-ascending" || sortOrder === "price-descending") {
      const direction = sortOrder === "price-ascending" ? 1 : -1;
      return matches.sort(
        (first, second) => direction * (first.price - second.price),
      );
    }

    if (sortOrder === "rating") {
      return matches.sort((first, second) => second.rating - first.rating);
    }

    return matches;
  }, [products, search, category, sortOrder]);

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

      <div className="catalog__controls">
        <label>
          <span>Category</span>
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="">All categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Sort by</span>
          <select
            value={sortOrder}
            onChange={(event) => setSortOrder(event.target.value)}
          >
            <option value="featured">Featured</option>
            <option value="title">Name</option>
            <option value="price-ascending">Price: low to high</option>
            <option value="price-descending">Price: high to low</option>
            <option value="rating">Top rated</option>
          </select>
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
        <div className="catalog__message catalog__message--empty" role="status">
          <p>
            {products.length === 0
              ? "No products are available right now."
              : "No products match these filters."}
          </p>
          {products.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setCategory("");
              }}
            >
              Clear filters
            </button>
          )}
        </div>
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
