const Product = ({ title, thumbnail, price, rating, description }) => {
  return (
    <div className="max-w-sm rounded-xl border border-gray-200 bg-white p-4 text-left shadow-sm transition hover:shadow-md dark:border-gray-700 dark:bg-gray-800">
      <img
        src={thumbnail}
        alt={title}
        className="mb-4 h-44 w-full rounded-lg bg-gray-100 object-cover dark:bg-gray-700"
      />
      <div className="mb-1 flex items-start justify-between gap-2">
        <h2 className="line-clamp-1 text-lg font-semibold text-gray-900 dark:text-white">
          {title}
        </h2>
        <span className="shrink-0 rounded-md bg-purple-100 px-2 py-0.5 text-sm font-semibold text-purple-700 dark:bg-purple-900/40 dark:text-purple-300">
          ${price}
        </span>
      </div>
      <p className="mb-2 text-sm font-medium text-amber-500">★ {rating}</p>
      <p className="line-clamp-2 text-sm text-gray-600 dark:text-gray-300">
        {description}
      </p>
    </div>
  );
};

export default Product;
