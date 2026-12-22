import readline from "readline/promises";
import { stdin, stdout } from "process";
import { readFile, writeFile } from "fs/promises";
import { fileURLToPath } from "node:url";
import {
  addCartItem,
  calculateCartTotal,
  createCheckoutSummary,
  removeCartItem,
  updateCartQuantity,
} from "./cart.js";

const FILE = fileURLToPath(new URL("./product.json", import.meta.url));

const getCart = async () => {
  const data = await readFile(FILE, "utf-8");
  return JSON.parse(data);
};

const saveCart = async (myCart) => {
  await writeFile(FILE, JSON.stringify(myCart, null, 2));
};

const addToCart = async (product) => {
  const myCart = await getCart();
  const addedProduct = addCartItem(myCart, product);
  await saveCart(myCart);
  console.log(`Product ${addedProduct.id} added to cart`);
};

const showCart = async () => {
  const data = await getCart();
  console.table(data);
  console.log("You have to pay: Rs.", calculateCartTotal(data));
};

const removeFromCart = async (id) => {
  const data = await getCart();
  if (!removeCartItem(data, id)) {
    console.log(`No product found with id ${id}`);
    return false;
  }

  await saveCart(data);
  console.log(`Product ${id} removed from cart`);
  return true;
};

const setCartQuantity = async (id, quantity) => {
  const data = await getCart();
  if (!updateCartQuantity(data, id, quantity)) {
    console.log(`No product found with id ${id}`);
    return false;
  }

  await saveCart(data);
  console.log(`Quantity for product ${id} set to ${quantity}`);
  return true;
};

const checkout = async () => {
  const data = await getCart();
  const summary = createCheckoutSummary(data);
  console.log(`Items in cart: ${summary.itemCount}`);
  console.log(`Order total: Rs. ${summary.total}`);
  console.log("Your cart remains saved.");
};

const main = async () => {
  let choice;
  const cin = readline.createInterface({ input: stdin, output: stdout });
  do {
    console.log("Welcome to Flipkart 🤸");
    console.log("1.......... Show cart");
    console.log("2.......... Add Product");
    console.log("3.......... Remove Product");
    console.log("4.......... Update Quantity");
    console.log("5.......... Checkout");
    choice = await cin.question("Enter your choice:");
    switch (Number(choice)) {
      case 1:
        await showCart();
        break;
      case 2:
        let data = await cin.question("Enter id,name,price,qty:");
        const [id, name, price, qty] = data
          .split(",")
          .map((item) => item.trim());
        const product = {
          id: Number(id),
          name,
          price: Number(price),
          qty: Number(qty),
        };
        try {
          await addToCart(product);
        } catch (error) {
          console.log(`Could not add product: ${error.message}`);
        }

        break;
      case 3:
        const removeId = Number(await cin.question("Enter product id to remove:"));
        await removeFromCart(removeId);
        break;
      case 4:
        const updateId = Number(await cin.question("Enter product id:"));
        const quantity = Number(await cin.question("Enter new quantity:"));
        if (!Number.isSafeInteger(updateId) || updateId < 1) {
          console.log("Product id must be a positive integer.");
          break;
        }
        if (!Number.isSafeInteger(quantity) || quantity < 1) {
          console.log("Quantity must be a positive integer.");
          break;
        }
        await setCartQuantity(updateId, quantity);
        break;
      case 5:
        await checkout();
        console.log("See you later");
        break;
      default:
        console.log("Invalid choice! try again 🛑");
    }
  } while (choice != 5);
  cin.close();
};

main();
