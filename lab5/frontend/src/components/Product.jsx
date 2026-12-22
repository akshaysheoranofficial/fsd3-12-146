import { useState } from "react";

const formatPrice = (price) => {
  if (!Number.isFinite(price)) {
    return "Price unavailable";
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
};

const Product = ({ title, thumbnail, price, rating, description, brand, category }) => {
  const productTitle = title || "Untitled product";
  const [hasImageError, setHasImageError] = useState(false);

  return (
    <article className="product-card">
      <div className="product-card__image">
        {thumbnail && !hasImageError ? (
          <img
            src={thumbnail}
            alt={productTitle}
            loading="lazy"
            onError={() => setHasImageError(true)}
          />
        ) : (
          <span>Image unavailable</span>
        )}
      </div>
      <div className="product-card__content">
        <div className="product-card__meta">
          {category && <span>{category}</span>}
          {brand && <span>{brand}</span>}
        </div>
        <div className="product-card__title-row">
          <h2>{productTitle}</h2>
          <p className="product-card__price">{formatPrice(price)}</p>
        </div>
        {Number.isFinite(rating) && (
          <p className="product-card__rating" aria-label={`Rated ${rating.toFixed(1)} out of 5`}>
            <span aria-hidden="true">★</span> {rating.toFixed(1)} / 5
          </p>
        )}
        <p className="product-card__description">
          {description || "No description is available for this product."}
        </p>
      </div>
    </article>
  );
};

export default Product;
