export const calculateCartTotal = (cart) => {
  if (!Array.isArray(cart)) {
    throw new TypeError("Cart data must be an array.");
  }

  return cart.reduce((total, item) => {
    if (
      !item ||
      !Number.isFinite(item.price) ||
      !Number.isFinite(item.qty) ||
      item.price < 0 ||
      item.qty < 0
    ) {
      throw new TypeError("Cart items must have valid price and quantity values.");
    }

    return total + item.price * item.qty;
  }, 0);
};

export const createCheckoutSummary = (cart) => {
  const total = calculateCartTotal(cart);
  const itemCount = cart.reduce((count, item) => count + item.qty, 0);
  return { itemCount, total };
};

export const addCartItem = (cart, product) => {
  if (
    !Array.isArray(cart) ||
    !product ||
    !Number.isSafeInteger(product.id) ||
    product.id < 1 ||
    typeof product.name !== "string" ||
    !product.name.trim() ||
    !Number.isFinite(product.price) ||
    product.price < 0 ||
    !Number.isSafeInteger(product.qty) ||
    product.qty < 1
  ) {
    throw new TypeError("Product requires a valid ID, name, price, and quantity.");
  }

  const existing = cart.find((item) => item.id === product.id);
  if (existing) {
    existing.qty += product.qty;
    return { ...existing };
  }

  const newItem = { ...product, name: product.name.trim() };
  cart.push(newItem);
  return { ...newItem };
};

export const removeCartItem = (cart, id) => {
  const index = cart.findIndex((item) => item.id === id);
  if (index === -1) {
    return false;
  }

  cart.splice(index, 1);
  return true;
};

export const updateCartQuantity = (cart, id, quantity) => {
  if (!Number.isSafeInteger(quantity) || quantity < 1) {
    throw new TypeError("Quantity must be a positive integer.");
  }

  const item = cart.find((cartItem) => cartItem.id === id);
  if (!item) {
    return false;
  }

  item.qty = quantity;
  return true;
};
