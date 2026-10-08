<<<<<<< HEAD
import {EventEmitter} from "events";

const button = new EventEmitter();

button.on("hello", () => {
    console.log("Hello World 1");
})

button.on("hello", () => {
    console.log("Hello World 2");
})

button.emit("hello");
=======
import { EventEmitter } from "events";

const button = new EventEmitter();

button.on("click", () => {
  console.log("Task 1");
});

button.on("click", () => {
  console.log("Task 2");
});

button.emit("click");
>>>>>>> 9d7d59f0d251f28eb1204b877413a21009d560e1
