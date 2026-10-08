<<<<<<< HEAD
// DOM => Document Object Model
import { EventEmitter } from "events";

const button = new EventEmitter();
button.on("click" , () => {
    console.log("Button Clicked")
});

button.emit("click");
=======
// DOM -> Document Object Model
import { EventEmitter } from "events";

const button = new EventEmitter();

button.on("click", () => {
  console.log("Button clicked");
});

button.emit("click");
>>>>>>> 9d7d59f0d251f28eb1204b877413a21009d560e1
