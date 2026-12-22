import assert from "node:assert/strict";
import { test } from "node:test";
import {
  calculateCartTotal,
  removeCartItem,
  updateCartQuantity,
} from "./cart.js";

test("calculates cart total from each item's price and quantity", () => {
  assert.equal(
    calculateCartTotal([
      { price: 250, qty: 2 },
      { price: 100, qty: 3 },
    ]),
    800,
  );
});

test("an empty cart has a zero total", () => {
  assert.equal(calculateCartTotal([]), 0);
});

test("rejects malformed cart data instead of reporting a false total", () => {
  assert.throws(() => calculateCartTotal([{ price: "10", qty: 2 }]), TypeError);
});

test("removes a matching product and leaves the cart unchanged for missing IDs", () => {
  const cart = [
    { id: 1, name: "First", price: 10, qty: 1 },
    { id: 2, name: "Second", price: 20, qty: 2 },
  ];

  assert.equal(removeCartItem(cart, 2), true);
  assert.deepEqual(cart, [{ id: 1, name: "First", price: 10, qty: 1 }]);
  assert.equal(removeCartItem(cart, 99), false);
  assert.deepEqual(cart, [{ id: 1, name: "First", price: 10, qty: 1 }]);
});

test("updates a product quantity without changing other cart entries", () => {
  const cart = [
    { id: 1, name: "First", price: 10, qty: 1 },
    { id: 2, name: "Second", price: 20, qty: 2 },
  ];

  assert.equal(updateCartQuantity(cart, 2, 5), true);
  assert.deepEqual(cart[1], { id: 2, name: "Second", price: 20, qty: 5 });
  assert.equal(updateCartQuantity(cart, 99, 3), false);
  assert.throws(() => updateCartQuantity(cart, 1, 0), TypeError);
});
