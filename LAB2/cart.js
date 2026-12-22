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

export const removeCartItem = (cart, id) => {
  const index = cart.findIndex((item) => item.id === id);
  if (index === -1) {
    return false;
  }

  cart.splice(index, 1);
  return true;
};
