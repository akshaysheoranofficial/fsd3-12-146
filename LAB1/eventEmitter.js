import { EventEmitter } from "node:events";

const login = (name) => {
<<<<<<< HEAD
  console.log(`${name} has logged in.`);
};

const start = () => {
  console.log("Starting the application...");
};

const working = (name) => {
  console.log(`${name}, add items to cart`);
};

const checkout = (name) => {
  console.log(`${name}, proceed to checkout`);
};

const task = new EventEmitter();
task.once("greeting", start);
task.on("greeting", login);
task.on("greeting", working);
task.on("greeting", checkout);

task.once("exit", (name) => {
  console.log(`${name} is shutting down the system...`);
});

task.emit("greeting", "Mayank");
task.emit("greeting", "Ajyendra");
task.off("greeting", working);
task.emit("greeting", "Rohit");
=======
  console.log(`${name} logged in`);
};

const start = () => {
  console.log("System starts");
};
const working = (name) => {
  console.log(`${name} add items to cart`);
};
const checkout = (name) => {
  console.log(`${name} logged out`);
};

const task = new EventEmitter();
task.once("greet", start);
task.on("greet", login);
task.on("greet", working);
task.on("greet", checkout);

task.once("exit", () => {
  console.log("System shutting down");
});

task.emit("greet", "Mayank Bansal");
task.emit("greet", "Mudit Lohani");
task.off("greet", working);
task.emit("greet", "Manya Goyal");
>>>>>>> 9d7d59f0d251f28eb1204b877413a21009d560e1
task.emit("exit", "Manager");
