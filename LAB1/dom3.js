import { EventEmitter } from "events";

const button = new EventEmitter();

button.on("click", (uname) => {
<<<<<<< HEAD
  console.log(`Button clicked by ${uname}`);
});

button.emit("click", "Ajyendra");
button.emit("click", "Mayank");
button.emit("click", "Rishi");
=======
  console.log(`button clicked by ${uname}`);
});

button.emit("click", "Raju");
button.emit("click", "Kaju");
button.emit("click", "Rani ");
>>>>>>> 9d7d59f0d251f28eb1204b877413a21009d560e1
button.emit("click");
