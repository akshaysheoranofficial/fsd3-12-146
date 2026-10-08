import { EventEmitter } from "node:events";

class OrderSystem extends EventEmitter {
  placeOrder(order) {
    console.log(`\n📦 Order received: #${order.id} for ${order.customerName}`);

<<<<<<< HEAD
    console.log("Saving order to database...");

=======
    // Simulate saving to database
    console.log("Saving order to database...");

    // Emit event — everything below reacts independently
>>>>>>> 9d7d59f0d251f28eb1204b877413a21009d560e1
    this.emit("orderPlaced", order);
  }
}

const orderSystem = new OrderSystem();

<<<<<<< HEAD
=======
// --- Listener 1: Email service ---
>>>>>>> 9d7d59f0d251f28eb1204b877413a21009d560e1
orderSystem.on("orderPlaced", (order) => {
  console.log(`📧 Sending confirmation email to ${order.email}...`);
});

<<<<<<< HEAD
=======
// --- Listener 2: Inventory service ---
>>>>>>> 9d7d59f0d251f28eb1204b877413a21009d560e1
orderSystem.on("orderPlaced", (order) => {
  order.items.forEach((item) => {
    console.log(`📉 Reducing stock for "${item.name}" by ${item.qty}`);
  });
});

<<<<<<< HEAD
=======
// --- Listener 3: Shipping service ---
>>>>>>> 9d7d59f0d251f28eb1204b877413a21009d560e1
orderSystem.on("orderPlaced", (order) => {
  console.log(`🚚 Creating shipping label for order #${order.id}`);
});

<<<<<<< HEAD
=======
// --- Listener 4: Analytics/logging ---
>>>>>>> 9d7d59f0d251f28eb1204b877413a21009d560e1
orderSystem.on("orderPlaced", (order) => {
  console.log(`📊 Logging order #${order.id} — total: ₹${order.total}`);
});

<<<<<<< HEAD
=======
// --- Error handling ---
>>>>>>> 9d7d59f0d251f28eb1204b877413a21009d560e1
orderSystem.on("error", (err) => {
  console.error("❌ Order system error:", err.message);
});

<<<<<<< HEAD
=======
// --- Simulate placing an order ---
>>>>>>> 9d7d59f0d251f28eb1204b877413a21009d560e1
orderSystem.placeOrder({
  id: "ORD1001",
  customerName: "Dhanesh Kumar",
  email: "dhanesh@example.com",
  items: [
    { name: "Wireless Mouse", qty: 1 },
    { name: "Mechanical Keyboard", qty: 1 },
<<<<<<< HEAD
    { name: "Mechanical Mouse", qty: 2 }
  ],
  total: 2499,
});
=======
    { name: "Wireless headset", qty: 2 },
    { name: "HP Laptop", qty: 1 },
  ],
  total: 52499,
});
>>>>>>> 9d7d59f0d251f28eb1204b877413a21009d560e1
